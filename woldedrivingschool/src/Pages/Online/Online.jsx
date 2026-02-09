import React from 'react'

function Online() {
  return (
    <main class="online">
      <h1>Online Classes</h1>
      <p>
        Complete your classroom hours from home with our interactive online
        driver education platform.
      </p>

      <section>
        <h2>How It Works</h2>
        <ul>
          <li>Access video lessons, quizzes, and practice tests 24/7</li>
          <li>Track your progress and resume where you left off</li>
          <li>Chat and email support with instructors</li>
        </ul>
      </section>

      <section>
        <h2>Requirements</h2>
        <ul>
          <li>Stable internet connection and a computer, tablet, or phone</li>
          <li>Headphones or speakers for audio lessons</li>
        </ul>
      </section>

      <section>
        <a class="btn primary" href="registration.html">
          Enroll in Online Classes
        </a>
      </section>
    </main>
  );
}

export default Online