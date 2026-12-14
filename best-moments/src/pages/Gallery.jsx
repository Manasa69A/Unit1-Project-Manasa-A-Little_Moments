import { useNavigate } from 'react-router-dom'

// Imports the component that displays all memory cards
import MemoryList from '../components/MemoryList/MemoryList'

import './Gallery.css'

// Receives baby profile and memories from App.jsx
function Gallery({ babyProfile, memories, onMemoryDelete }) {
  
  // Sends the selected memory ID to the App component
  function onDelete(memoryId) {
      onMemoryDelete(memoryId)
  }
  
  const navigate = useNavigate()

  return (
    <section className="gallery-page">

      {/* Baby welcome section */}
      {babyProfile ? (
        <div className="welcome-card">

          <div className="welcome-profile">

            {/* Displays baby's uploaded photo */}
            {babyProfile.photoPreview ? (
              <img
                src={babyProfile.photoPreview}
                alt="Baby profile"
                className="gallery-profile-photo"
              />
            ) : (
              <div className="gallery-photo-placeholder">
                ♡
              </div>
            )}

            <div>
              <p className="welcome-subtitle">
                Welcome to your memory space!
              </p>

              <h2>
                Hello, {babyProfile.babyName}! ♡
              </h2>

              <p>
                Let's save all your precious little moments.
              </p>
            </div>

          </div>

          {/* Navigates to Add Memory page */}
          <button
            className="add-memory-button"
            onClick={() => navigate('/add-memory')}
          >
            + Add Memory
          </button>

        </div>
      ) : (
        <div className="empty-gallery">
          <h2>Welcome to Little Moments ♡</h2>

          <p>Create a baby profile to get started.</p>

          <button
            onClick={() => navigate('/profile')}
            className="add-memory-button"
          >
            Create Baby Profile
          </button>
        </div>
      )}

      {/* Displays all saved memories */}
      <div className="memories-section">

        <h2>Your Baby's Memories</h2>

        <MemoryList 
         memories={memories} 
         onDelete={onDelete}
        />

      </div>

    </section>
  )
}

export default Gallery