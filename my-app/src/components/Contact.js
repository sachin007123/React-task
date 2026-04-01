import React, { useState } from 'react';

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="page">
      <h2>Contact</h2>
      {sent ? (
        <p className="cart-msg">✅ Message sent! We'll get back to you soon.</p>
      ) : (
        <form className="form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
          <input type="text"  placeholder="Your Name"    required />
          <input type="email" placeholder="Your Email"   required />
          <textarea           placeholder="Your Message" rows="4" required />
          <button type="submit">Send</button>
        </form>
      )}
    </div>
  );
}

export default Contact;