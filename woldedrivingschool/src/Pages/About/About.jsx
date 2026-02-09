import React from 'react'

function About() {
  return (
    <main class="about">
      <section>
        <h1>About Wolde Driving School</h1>
        <p>
          Wolde Driving School was founded to provide safe, high‑quality driver
          education for teens and adults in Alexandria and the surrounding area.
        </p>
        <p>
          Our mission is to help every student build strong driving habits,
          understand traffic laws, and develop the confidence needed to handle
          real‑world road conditions.
        </p>
      </section>

      <section class="about-instructors">
        <h2>Meet Our Instructors</h2>
        <p>
          All instructors are state‑licensed, background‑checked, and trained in
          working with nervous or first‑time drivers.
        </p>
        <ul>
          <li>Patient, step‑by‑step instruction style</li>
          <li>Experience with both teen and adult learners</li>
          <li>
            Multi‑language support available (English, Amharic, Spanish, etc.)
          </li>
        </ul>
      </section>

      <section class="about-vehicles">
        <h2>Safe, Modern Vehicles</h2>
        <p>
          Our fleet includes automatic transmission vehicles with dual controls,
          air bags, and regular safety inspections.
        </p>
      </section>
    </main>
  );
}

export default About