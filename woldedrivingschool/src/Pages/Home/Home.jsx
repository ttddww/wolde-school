import React from 'react'

function Home() {
  return (
    <main class="home">
      <section class="hero">
        <div class="hero-text">
          <h1>Learn to Drive with Confidence</h1>
          <p>
            Wolde Driving School helps new and experienced drivers become safe,
            confident, and road‑ready in Northern Virginia.
          </p>
          <div class="hero-buttons">
            <a class="btn primary" href="registration.html">
              Register Now
            </a>
            <a class="btn secondary" href="programs.html">
              View Programs
            </a>
          </div>
        </div>
      </section>

      <section class="highlights">
        <div class="highlight">
          <h3>Certified Instructors</h3>
          <p>
            State‑licensed instructors with years of experience teaching teens
            and adults.
          </p>
        </div>
        <div class="highlight">
          <h3>Flexible Scheduling</h3>
          <p>
            Evening, weekend, and online classroom options to fit your life.
          </p>
        </div>
        <div class="highlight">
          <h3>Modern Training Vehicles</h3>
          <p>
            Dual‑control vehicles maintained to the highest safety standards.
          </p>
        </div>
      </section>

      <section class="featured-programs">
        <h2>Popular Programs</h2>
        <div class="program-grid">
          <article>
            <h3>Teen Driver Education</h3>
            <p>
              Meets Virginia classroom and behind‑the‑wheel requirements for new
              teen drivers.
            </p>
            <a href="programs.html#teen">Learn more</a>
          </article>
          <article>
            <h3>Adult Driving Lessons</h3>
            <p>
              Private, one‑on‑one lessons tailored to your experience and
              comfort level.
            </p>
            <a href="programs.html#adult">Learn more</a>
          </article>
          <article>
            <h3>Road Test Prep</h3>
            <p>
              Targeted sessions focused on the DMV skills test route and
              criteria.
            </p>
            <a href="programs.html#roadtest">Learn more</a>
          </article>
        </div>
      </section>

      <section class="testimonials">
        <h2>Student Success Stories</h2>
        <blockquote>
          “Wolde Driving School made me feel calm and prepared. I passed my test
          on the first try!”
          <cite>— Sarah K.</cite>
        </blockquote>
      </section>
    </main>
  );
}

export default Home