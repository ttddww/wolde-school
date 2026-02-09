import React from 'react'

function Programs() {
  return (
    <main class="programs">
      <h1>Programs</h1>
      <p>Choose the program that fits your driving experience and goals.</p>

      <section id="teen">
        <h2>Teen Driver Education</h2>
        <p>
          Designed for students ages 15½ to 18 who are earning their first
          driver’s license.
        </p>
        <ul>
          <li>30 hours classroom instruction (in‑person or online)</li>
          <li>7 in‑car sessions + 7 observation sessions</li>
          <li>Meets Virginia driver education requirements</li>
          <li>Completion certificate provided for the DMV</li>
        </ul>
      </section>

      <section id="adult">
        <h2>Adult Driving Lessons</h2>
        <p>
          Flexible lessons tailored to adults who are new to driving or
          returning after a break.
        </p>
        <ul>
          <li>Private 60‑ or 90‑minute lessons</li>
          <li>Pickup and drop‑off within service area</li>
          <li>Custom lesson plans focused on your skill level</li>
        </ul>
      </section>

      <section id="roadtest">
        <h2>Road Test Preparation</h2>
        <p>
          Focused practice for the DMV road skills exam, including mock tests
          and feedback.
        </p>
        <ul>
          <li>Parking practice (parallel, three‑point turns)</li>
          <li>Common test routes and maneuvers</li>
          <li>Test‑day car rental available</li>
        </ul>
      </section>

      <section id="defensive">
        <h2>Defensive Driving / Point Reduction</h2>
        <p>
          Classroom course emphasizing hazard perception and risk management.
        </p>
      </section>
    </main>
  );
}

export default Programs