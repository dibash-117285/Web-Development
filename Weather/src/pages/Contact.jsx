import { useState } from "react";

const EMPTY = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Enter a message.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // No backend in this project, so we just confirm on screen.
      setSent(true);
      setForm(EMPTY);
    }
  };

  return (
    <main className="page">
      <h1>Contact us</h1>
      <form onSubmit={handleSubmit} noValidate className="form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={form.name}
            onChange={handleChange} aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined} />
          {errors.name && <span id="name-err" className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email}
            onChange={handleChange} aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-err" : undefined} />
          {errors.email && <span id="email-err" className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message}
            onChange={handleChange} aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-err" : undefined} />
          {errors.message && <span id="message-err" className="error">{errors.message}</span>}
        </div>
        <button className="btn" type="submit">Send message</button>
        {sent && <p role="status" className="success">Message sent. Thank you!</p>}
      </form>
    </main>
  );
}
