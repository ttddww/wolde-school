import React from 'react'

function Contact() {
  return (
    <main class="contact">
      <h1>Contact Us</h1>
      <p>
        Have questions? Reach out and we’ll get back to you as soon as possible.
      </p>

      <section class="contact-grid">
        <div>
          <h2>Get in Touch</h2>
          <form action="/send-message" method="post" class="form">
            <label>
              Name*
              <input type="text" name="name" required />
            </label>
            <label>
              Email*
              <input type="email" name="email" required />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" />
            </label>
            <label>
              Message*
              <textarea name="message" rows="5" required></textarea>
            </label>
            <button type="submit" class="btn primary">
              Send Message
            </button>
          </form>
        </div>
        <div>
          <h2>Location & Hours</h2>
          <p>123 Main Street, Alexandria, VA 22314</p>
          <p>Mon–Fri: 9:00 AM – 7:00 PM</p>
          <p>Sat: 9:00 AM – 3:00 PM</p>
          <p>Phone: (703) 555-1234</p>
        </div>
      </section>
    </main>
  );
}

export default Contact