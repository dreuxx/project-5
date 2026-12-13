// Test the real HTTP routes against a local PostgREST stand-in.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { test } from "node:test";
process.env.CORS_ORIGINS = "http://localhost:5173, https://class.example";
const { default: app } = await import("../src/app.ts");

test("observation lifecycle and error responses", async (t) => {
  const id = "11111111-1111-4111-8111-111111111111";
  const userA = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  const userB = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
  let row,
    unavailable = false;
  const store = createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    res.setHeader("Content-Type", "application/json");
    const send = (data, status = 200) => {
      res.statusCode = status;
      res.end(JSON.stringify(data));
    };
    const token = req.headers.authorization;
    const owner =
      token === "Bearer local-reader-a"
        ? userA
        : token === "Bearer local-reader-b"
          ? userB
          : null;
    if (url.pathname === "/auth/v1/user") {
      assert.equal(req.headers.apikey, "test-verifier");
      return owner
        ? send({ id: owner })
        : send({ message: "Invalid token" }, 401);
    }
    assert.equal(url.pathname, "/rest/v1/notebook_entries");
    assert.equal(req.headers.apikey, "test-public");
    assert.ok(owner);
    if (req.method !== "POST") {
      assert.equal(url.searchParams.get("user_id"), "eq." + owner);
      if (row && row.user_id !== owner) return send([]);
    }
    if (unavailable)
      return send({ message: "unavailable", code: "DB_ERROR" }, 500);
    let body = "";
    for await (const chunk of req) body += chunk;
    if (req.method === "POST") {
      row = { ...JSON.parse(body), id, created_at: "2026-01-01T00:00:00Z" };
      return send(row, 201);
    }
    if (req.method === "GET") {
      let rows = row ? [row] : [];
      for (const key of ["pdb_code", "id"])
        if (url.searchParams.has(key))
          rows = rows.filter(
            (r) => "eq." + r[key] === url.searchParams.get(key),
          );
      return send(
        req.headers.accept?.includes("vnd.pgrst.object")
          ? (rows[0] ?? null)
          : rows,
      );
    }
    assert.equal(url.searchParams.get("id"), "eq." + id);
    if (req.method === "PATCH") {
      Object.assign(row, JSON.parse(body));
      return send(
        req.headers.accept?.includes("vnd.pgrst.object") ? row : [row],
      );
    }
    if (req.method === "DELETE") {
      row = null;
      return send(
        req.headers.accept?.includes("vnd.pgrst.object") ? { id } : [{ id }],
      );
    }
    send({}, 405);
  });
  store.listen(0, "127.0.0.1");
  await once(store, "listening");
  process.env.SUPABASE_URL = "http://127.0.0.1:" + store.address().port;
  process.env.SUPABASE_SECRET_KEY = "test-verifier";
  process.env.SUPABASE_PUBLISHABLE_KEY = "test-public";
  const api = app.listen(0, "127.0.0.1");
  await once(api, "listening");
  t.after(() => {
    api.close();
    store.close();
  });
  const base = "http://127.0.0.1:" + api.address().port + "/api/observations";
  async function call(method, path, status, body, reader = "local-reader-a") {
    const r = await fetch(base + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(reader && { Authorization: "Bearer " + reader }),
      },
      body,
    });
    const data = await r.json();
    assert.equal(r.status, status, JSON.stringify(data));
    return data;
  }
  const health = await fetch(new URL("/health", base));
  assert.deepEqual(await health.json(), { ok: true });
  for (const origin of [
    "http://localhost:5173",
    "https://class.example",
    "https://other.example",
  ]) {
    const preflight = await fetch(base, {
      method: "OPTIONS",
      headers: {
        origin,
        "Access-Control-Request-Method": "PATCH",
        "Access-Control-Request-Headers": "authorization,content-type",
      },
    });
    assert.equal(
      preflight.headers.get("access-control-allow-origin"),
      origin === "https://other.example" ? null : origin,
    );
  }
  for (const reader of ["", "invalid"]) {
    await call("GET", "", 401, undefined, reader);
    await call("POST", "", 401, "{", reader);
    await call("PATCH", "/" + id, 401, "{}", reader);
    await call("DELETE", "/" + id, 401, undefined, reader);
  }
  const payload = {
    note: "First",
    pdb_code: "1ehz",
    chain_id: "A",
    rotation: 30,
    highlighted: false,
  };
  await call("POST", "", 400, "{");
  await call(
    "POST",
    "",
    413,
    JSON.stringify({ ...payload, note: "x".repeat(20000) }),
  );
  await call("POST", "", 400, JSON.stringify({ ...payload, rotation: 200 }));
  await call("POST", "", 400, JSON.stringify({ ...payload, user_id: userB }));
  const created = await call("POST", "", 201, JSON.stringify(payload));
  assert.equal(created.pdb_code, "1EHZ");
  assert.equal(created.user_id, userA);
  assert.deepEqual(await call("GET", "", 200, undefined, "local-reader-b"), []);
  for (const verb of ["GET", "PATCH", "DELETE"])
    await call(
      verb,
      "/" + id,
      404,
      verb === "PATCH" ? '{"note":"Other"}' : undefined,
      "local-reader-b",
    );
  await call(
    "PATCH",
    "/" + id,
    400,
    JSON.stringify({ user_id: userB, note: "Change" }),
  );
  assert.equal((await call("GET", "?pdb=1EHZ", 200)).length, 1);
  assert.equal((await call("GET", "?pdb=1TRA", 200)).length, 0);
  assert.equal((await call("GET", "/" + id, 200)).note, "First");
  await call("PATCH", "/" + id, 400, '{"note":" "}');
  assert.equal(
    (await call("PATCH", "/" + id, 200, '{"note":"Updated"}')).note,
    "Updated",
  );
  assert.deepEqual(await call("DELETE", "/" + id, 200), { id });
  await call("GET", "/" + id, 404);
  await call("GET", "/bad", 400);
  unavailable = true;
  assert.deepEqual(await call("GET", "", 500), {
    error: "The notebook database is unavailable.",
  });
});
