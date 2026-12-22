import { useId, useState } from "react";
import { profile } from "./data";

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ID
  ? `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`
  : import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please enter a subject (at least 3 characters).";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
};

export default function Contact() {
  const uid = useId();
  const [v, setV] = useState({ name: "", email: "", subject: "", message: "", company: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle");

  const set = (k) => (e) => {
    const val = e.target.value;
    setV((prev) => ({ ...prev, [k]: val }));
    if (err[k]) setErr((prev) => ({ ...prev, [k]: undefined }));
    if (state !== "idle") setState("idle");
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    v.subject.trim() || `Portfolio Inquiry from ${v.name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${v.message.trim()}\n\n— ${v.name.trim()} (${v.email.trim()})`
  )}`;

  async function submit(ev) {
    ev.preventDefault();
    if (v.company) return; // honeypot
    const found = validate(v);
    setErr(found);
    if (Object.keys(found).length) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    if (!ENDPOINT) {
      setState("mailto");
      window.location.href = mailtoHref;
      return;
    }

    setState("sending");
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          email: v.email.trim(),
          subject: v.subject.trim(),
          message: v.message.trim(),
        }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      setState("sent");
      setV({ name: "", email: "", subject: "", message: "", company: "" });
    } catch {
      setState("error");
    }
  }

  const renderField = (k, label, { area = false, type = "text", placeholder = "" } = {}) => {
    const id = `${uid}-${k}`;
    const FieldTag = area ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <FieldTag
          id={id}
          name={k}
          value={v[k]}
          onChange={set(k)}
          rows={area ? 5 : undefined}
          type={area ? undefined : type}
          placeholder={placeholder}
          required
          autoComplete={k === "name" ? "name" : k === "email" ? "email" : "off"}
          aria-invalid={!!err[k]}
          aria-describedby={err[k] ? `${id}-err` : undefined}
        />
        {err[k] && (
          <p className="err" id={`${id}-err`} role="alert">
            {err[k]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="form contact-card" data-reveal>
      {renderField("name", "Full Name", { placeholder: "Your full name" })}
      {renderField("email", "Email Address", { type: "email", placeholder: "you@example.com" })}
      {renderField("subject", "Subject", { placeholder: "Internship, project, or collaboration" })}
      {renderField("message", "Message", {
        area: true,
        placeholder: "Tell me briefly about the opportunity or project...",
      })}
      <input
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={v.company}
        onChange={set("company")}
      />
      <button type="submit" className="btn primary" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Send Message"}
      </button>
      <div className="status" role="status" aria-live="polite">
        {state === "sent" && (
          <p className="status-ok">Message sent successfully. I&apos;ll reply to your email soon.</p>
        )}
        {state === "error" && (
          <p className="status-err">
            Could not deliver via form endpoint.{" "}
            <a href={mailtoHref}>Send via your email app</a> or email {profile.email}.
          </p>
        )}
        {state === "mailto" && (
          <p className="status-info">
            No form backend is configured for this static build —{" "}
            <a href={mailtoHref}>open your email app to send to {profile.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
