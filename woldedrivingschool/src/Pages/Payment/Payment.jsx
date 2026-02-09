import React from 'react'

function Payment() {
  return (
    <main class="payment">
  <h1>Payment</h1>
  <p>Securely pay your tuition online. All major credit and debit cards accepted.</p>

  <section class="pricing">
    <article>
      <h2>Teen Driver Education</h2>
      <p class="price">$550</p>
      <p>Includes classroom and behind‑the‑wheel.</p>
    </article>
    <article>
      <h2>Adult Driving Lesson</h2>
      <p class="price">$90 / lesson</p>
      <p>One 90‑minute private session.</p>
    </article>
    <article>
      <h2>Road Test Prep</h2>
      <p class="price">$160</p>
      <p>Includes 2 practice sessions.</p>
    </article>
  </section>

  <section class="payment-form">
    <h2>Online Payment</h2>
    {/* <!-- Replace with Stripe/processor integration --> */}
    <form action="/process-payment" method="post" class="form">
      <label>
        Student Name*
        <input type="text" name="student_name" required />
      </label>
      <label>
        Email*
        <input type="email" name="email" required />
      </label>
      <label>
        Program*
        <select name="program" required>
          <option value="">Select a program</option>
          <option value="teen">Teen Driver Education</option>
          <option value="adult">Adult Driving Lessons</option>
          <option value="roadtest">Road Test Prep</option>
          <option value="defensive">Defensive Driving</option>
        </select>
      </label>
      <label>
        Amount (USD)*
        <input type="number" step="0.01" name="amount" required />
      </label>

      {/* <!-- You would embed your payment gateway widget here --> */}

      <button type="submit" class="btn primary">Proceed to Secure Payment</button>
    </form>
  </section>
</main>

  )
}

export default Payment