import { useState } from "react";
import { supabase } from "../services/session";

export function SignIn({ error }) {
  const [register, setRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const credentials = {
      email: values.get("email").trim(),
      password: values.get("password"),
    };
    setBusy(true);
    setFeedback("");
    try {
      const { data, error } = register
        ? await supabase.auth.signUp(credentials)
        : await supabase.auth.signInWithPassword(credentials);
      if (error) throw error;
      if (!data.session) {
        form.elements.password.value = "";
        setRegister(false);
        setFeedback("Check your email to confirm your account, then sign in.");
      }
    } catch (err) {
      setFeedback(
        err.message === "Failed to fetch"
          ? "Could not reach the sign-in service. Check your connection and try again."
          : err.message || "Sign-in failed. Please retry.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (!supabase)
    return (
      <p className="connection" role="status">
        The notebook isn't connected yet. You can still explore the public
        collection.
      </p>
    );
  return (
    <form className="account-form" onSubmit={submit}>
      <h3>{register ? "Create your account" : "Sign in"}</h3>
      <label>
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={busy}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          autoComplete={register ? "new-password" : "current-password"}
          minLength={register ? 8 : 1}
          required
          disabled={busy}
        />
      </label>
      {register && <p>Use at least eight characters.</p>}
      <div className="account-actions">
        <button className="button" disabled={busy}>
          {busy ? "Please wait…" : register ? "Sign up" : "Sign in"}
        </button>
        <button
          type="button"
          className="quiet"
          disabled={busy}
          onClick={(e) => {
            setRegister(!register);
            setFeedback("");
            e.currentTarget.form.elements.password.value = "";
          }}
        >
          {register ? "I have an account" : "Create account"}
        </button>
      </div>
      <p role="status">{feedback || error}</p>
    </form>
  );
}

export function SignOut({ email }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function leave() {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      setMessage("Sign out failed. Reconnect and try again.");
      setBusy(false);
    }
  }
  return (
    <div className="identity">
      <span>
        Signed in as <strong>{email}</strong>
      </span>
      <button className="quiet" onClick={leave} disabled={busy}>
        {busy ? "Signing out…" : "Sign out"}
      </button>
      {message && <span role="alert">{message}</span>}
    </div>
  );
}
