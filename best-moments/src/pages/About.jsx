import './About.css'

// Displays information about the Little Moments application
function About() {
  return (
    <section className="about-page">

      {/* Page heading */}
      <h2>About Little Moments</h2>

      {/* Introduction to the application */}
      <p className="about-intro">
        Little Moments is a special place to save and celebrate
        your baby's precious memories during their first year.
      </p>

      {/* Explains the main application features */}
      <div className="about-section">
        <h3>What You Can Do</h3>

        <ul>
          <li>Create and save your baby's profile.</li>
          <li>Upload photos of special moments.</li>
          <li>Add titles, dates, and descriptions to memories.</li>
          <li>View your saved memories in one gallery.</li>
        </ul>
      </div>

      {/* Closing message */}
      <p className="about-message">
        Every little moment becomes a beautiful memory. ♡
      </p>

    </section>
  )
}

export default About