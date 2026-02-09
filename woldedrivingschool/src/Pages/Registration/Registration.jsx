import React from 'react'

function Registration() {
  return (
    <main class="registration">
      <h1>Student Registration</h1>
      <p>
        Complete the form below to register for Wolde Driving School. We will
        contact you within one business day to confirm your schedule.
      </p>

      <form action="/submit-registration" method="post" class="form">
        <h2>Student Information</h2>
        <label>
          Full Name*
          <input type="text" name="name" required />
        </label>
        <label>
          Date of Birth*
          <input type="date" name="dob" required />
        </label>
        <label>
          Email*
          <input type="email" name="email" required />
        </label>
        <label>
          Phone*
          <input type="tel" name="phone" required />
        </label>
        <label>
          Address
          <input type="text" name="address" />
        </label>

        <h2>Program Details</h2>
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
          Preferred Start Date
          <input type="date" name="start_date" />
        </label>

        <label>
          Preferred Schedule
          <select name="schedule">
            <option value="">Select a schedule</option>
            <option value="weekday_evening">Weekday evenings</option>
            <option value="weekend">Weekends</option>
            <option value="flexible">Flexible</option>
          </select>
        </label>

        <h2>Parent/Guardian (for minors)</h2>
        <label>
          Parent/Guardian Name
          <input type="text" name="parent_name" />
        </label>
        <label>
          Parent/Guardian Phone
          <input type="tel" name="parent_phone" />
        </label>

        <label class="checkbox">
          <input type="checkbox" name="terms" required />I agree to the school
          policies and terms.
        </label>

        <button type="submit" class="btn primary">
          Submit Registration
        </button>
      </form>
    </main>
  );
}

export default Registration