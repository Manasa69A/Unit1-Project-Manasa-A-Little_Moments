import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './BabyProfile.css'

function BabyProfile({ onProfileSave }) {
  const navigate = useNavigate()

  const [babyName, setBabyName] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')

  function handlePhotoChange(event) {
    const selectedFile = event.target.files[0]

    if (selectedFile) {
      setPhoto(selectedFile)
      setPhotoPreview(URL.createObjectURL(selectedFile))
    }
  }

  function handleSubmit(event) {
  event.preventDefault()

    const babyProfile = {
        babyName,
        dateOfBirth,
        photo,
        photoPreview
   }

    onProfileSave(babyProfile)

    navigate('/gallery')
    }

  function handleCancel() {
    navigate('/')
  }

  return (
    <section className="profile-page">

      <div className="profile-card">

        <h2>Create Baby Profile ♡</h2>

        <p className="profile-description">
          Let's create a special space for your baby's memories.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="photo-upload">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Baby profile preview"
                className="profile-preview"
              />
            ) : (
              <div className="photo-placeholder">
                ♡
                <p>Upload Baby Photo</p>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="babyName">Baby's Name</label>

            <input
              type="text"
              id="babyName"
              value={babyName}
              onChange={(event) => setBabyName(event.target.value)}
              placeholder="Enter baby's name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="dateOfBirth">Date of Birth</label>

            <input
              type="date"
              id="dateOfBirth"
              value={dateOfBirth}
              onChange={(event) => setDateOfBirth(event.target.value)}
              required
            />
          </div>

          <div className="form-buttons">

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-button"
            >
              Save Profile
            </button>

          </div>

        </form>

      </div>

    </section>
  )
}

export default BabyProfile