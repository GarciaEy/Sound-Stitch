import { useEffect, useState } from "react";
import { apiFetch } from "../api";
import Window from "./Window";

export default function Guestbook() {
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch("/guestbook/count")
      .then((data) => setCount(data.count))
      .catch(() => {}); // the count is a nice extra; the form still works without it
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const data = await apiFetch("/guestbook", {
        method: "POST",
        body: { email },
      });
      setMessage(data.message);
      setEmail("");
      const fresh = await apiFetch("/guestbook/count");
      setCount(fresh.count);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Window title="guestbook">
      <div className="panel">
        <p className="muted">
          Displaying {count} of {count} entries (
          <a href="#guestbook-email">sign the guestbook</a>)
        </p>

        <form className="guestbook-form" onSubmit={handleSubmit}>
          <label htmlFor="guestbook-email">Join the club: your email</label>
          <div className="input-row">
            <input
              id="guestbook-email"
              type="email"
              className="text-input"
              placeholder="you@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="pill" disabled={saving}>
              {saving ? "Signing..." : "Sign the guestbook"}
            </button>
          </div>
          {message && (
            <p className="success" role="status">
              {message}
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </Window>
  );
}
