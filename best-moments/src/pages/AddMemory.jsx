import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddMemory.css'

// Receives the save function from App.jsx
function AddMemory({ onMemorySave }) {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')

  function handlePhotoChange(event) {
    const selectedFile = event.target.files[0]

    if (selectedFile) {
      setPhoto(selectedFile)
      setPhotoPreview(URL.createObjectURL(selectedFile))
    }
  }

     // Runs when the user submits the Add Memory form
  function handleSubmit(event) {

     // Prevents the browser from refreshing
        event.preventDefault()

     // Creates an object containing the new memory
        const memory = {
         id: Date.now(),
         title,
         description,
         date,
         photoPreview
        }

        // Sends the new memory to App.jsx
         onMemorySave(memory)

        // Returns the user to Gallery
         navigate('/gallery')
  }

  function handleCancel() {
    navigate('/gallery')
  }

  return (
    <section className="memory-page">

      <div className="memory-card">

        <h2>Add a Special Memory ♡</h2>

        <p className="memory-description">
          Save another beautiful moment from your baby's journey.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="memory-photo-upload">

            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Selected memory preview"
                className="memory-preview"
              />
            ) : (
              <div className="memory-photo-placeholder">
                ♡
                <p>Choose a Photo</p>
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              required
            />

          </div>

          <div className="memory-form-group">
            <label htmlFor="title">Memory Title</label>

            <input
              type="text"
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Example: First Smile"
              required
            />
          </div>

          <div className="memory-form-group">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Write about this special moment..."
              rows="4"
              required
            />
          </div>

          <div className="memory-form-group">
            <label htmlFor="memoryDate">Memory Date</label>

            <input
              type="date"
              id="memoryDate"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="memory-form-buttons">

            <button
              type="button"
              className="memory-cancel-button"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="memory-save-button"
            >
              Save Memory
            </button>

          </div>

        </form>

      </div>

    </section>
  )
}

export default AddMemory