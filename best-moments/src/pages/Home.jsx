import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate()

  function handleStart() {
    navigate('/profile')
  }

  return (
    <section className="home-page">

      <div className="home-text">
        <p className="home-subtitle">A beautiful journey begins here ♡</p>

        <h2>Welcome to Little Moments!</h2>

        <p className="home-description">
          Every smile, every milestone, and every little moment
          deserves to be remembered.
        </p>

        <p className="home-description">
          Create a special place to save your baby's precious
          memories throughout their first year.
        </p>

        <button
          className="start-button"
          onClick={handleStart}
        >
          Start Your Journey
        </button>
      </div>

      <div className="home-image">
        {/* <img
          src="/baby-welcome.jpg"
          alt="A peaceful baby resting on a soft blanket"
        /> */}
      </div>

    </section>
  )
}

export default Home