import React, { useState } from "react";

 function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="container py-5 bg-light rounded">
      <h2 className="text-primary fw-bold mb-3">Contact</h2>

      <form onSubmit={handleSubmit} className="row g-3">
        <input className="form-control" placeholder="Your Name" required />
        <input className="form-control" placeholder="Your Email" required />
        <textarea className="form-control" placeholder="Message" required></textarea>

        <button className="btn btn-primary w-auto">Send</button>
      </form>

      {sent && <p className="text-success fw-bold mt-3">Message Sent ✔</p>}
    </section>
  );
}
export default Contact;