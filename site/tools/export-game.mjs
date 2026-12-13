import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const destination = resolve(process.argv[2] ?? "Manana-el-mar.html");
const folder = new URL("../public/fold/", import.meta.url);
const read = (name) => readFile(new URL(name, folder), "utf8");

let html = await read("index.html");
const style = await read("game.css");
html = html.replace(
  /<link rel="stylesheet" href="\.\/game\.css"\s*\/>/,
  () => "<style>\n" + style + "</style>",
);
for (const [tag, name] of html.matchAll(/<script src="\.\/(\w+\.js)"><\/script>/g)) {
  const js = await read(name);
  html = html.replace(tag, () => "<script>\n" + js + "\n</script>");
}
if (/<script src=|<link rel="stylesheet"/.test(html)) throw new Error("Unbundled asset");
await writeFile(destination, html, { flag: "wx" });
console.log(destination);
