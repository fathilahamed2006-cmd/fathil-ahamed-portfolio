import { useState } from "react";
import { profile } from "./data";
const ENDPOINT = import.meta.env.VITE_FORMSPREE_ID ? `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}` : null;
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
};
export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", message: "", company: "" });
  const [err, setErr] = useState({}); const [state, setState] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  async function submit(ev) {
    ev.preventDefault();
    if (v.company) return; // honeypot
    const e = validate(v); setErr(e); if (Object.keys(e).length) return;
    if (!ENDPOINT) { setState("config"); return; }
    setState("sending");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: v.name, email: v.email, message: v.message }) });
      if (!r.ok) throw new Error();
      setState("sent"); setV({ name: "", email: "", message: "", company: "" });
    } catch { setState("error"); }
  }
  const Field = ({ k, label, area }) => {
    const P = area ? "textarea" : "input";
    return (<div className="field"><label htmlFor={k}>{label}</label>
      <P id={k} value={v[k]} onChange={set(k)} rows={area ? 5 : undefined} type={k === "email" ? "email" : "text"}
        autoComplete={k === "name" ? "name" : k === "email" ? "email" : "off"} aria-invalid={!!err[k]} aria-describedby={err[k] ? k + "-e" : undefined} />
      {err[k] && <p className="err" id={k + "-e"} role="alert">{err[k]}</p>}</div>);
  };
  return (
    <form onSubmit={submit} noValidate className="form" data-reveal>
      <Field k="name" label="Your name" /><Field k="email" label="Email" /><Field k="message" label="Your idea" area />
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.company} onChange={set("company")} />
      <button className="btn primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      <p className="status" role="status" aria-live="polite">
        {state === "sent" && "Message sent. I'll reply to your email soon."}
        {state === "error" && `Couldn't send. Email me directly at ${profile.email}.`}
        {state === "config" && "Form isn't connected yet: set VITE_FORMSPREE_ID in .env."}
      </p>
    </form>
  );
}
