import { useState } from "react";
const initialForm = { name: "", email: "", destination: "", date: "", travelers: "1", message: "" };

function Inquiry() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm(current => ({ ...current, [e.target.name]: e.target.value }));
    setErrors(current => ({ ...current, [e.target.name]: "" }));
    setSubmitted(false);
  }
  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (!form.destination.trim()) next.destination = "Please enter your destination.";
    if (!form.date) next.date = "Please select your travel date.";
    if (!form.travelers || Number(form.travelers) < 1) next.travelers = "At least 1 traveler is required.";
    return next;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  }
  return <section className="section page-section">
    <span className="eyebrow dark">LET'S PLAN SOMETHING GREAT</span>
    <h1>Travel Inquiry</h1><p className="section-subtitle">Share a few details about your dream trip.</p>
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" aria-invalid={!!errors.name} />{errors.name && <span className="field-error">{errors.name}</span>}</label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" aria-invalid={!!errors.email} />{errors.email && <span className="field-error">{errors.email}</span>}</label>
      <label>Preferred destination<input name="destination" value={form.destination} onChange={handleChange} placeholder="Where would you like to go?" />{errors.destination && <span className="field-error">{errors.destination}</span>}</label>
      <div className="form-two-columns">
        <label>Travel date<input name="date" type="date" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={handleChange} />{errors.date && <span className="field-error">{errors.date}</span>}</label>
        <label>Number of travelers<input name="travelers" type="number" min="1" max="30" value={form.travelers} onChange={handleChange} />{errors.travelers && <span className="field-error">{errors.travelers}</span>}</label>
      </div>
      <label>Message<textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your plans..." rows="4" /></label>
      <button className="primary-btn" type="submit">Submit inquiry →</button>
      {submitted && <p className="success-message" role="status">✓ Thank you! Your inquiry has been submitted successfully.</p>}
    </form>
    <p className="form-note">Frontend demo only — your inquiry is not sent to a server.</p>
  </section>;
}
export default Inquiry;