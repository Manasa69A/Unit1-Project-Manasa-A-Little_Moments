import './MemoryItem.css'

// This component displays one individual memory
function MemoryItem({ memory, onDelete }) {
  return (
    <article className="memory-item">

      {/* Displays the uploaded memory photo */}
      <img
        src={memory.photoPreview}
        alt={memory.title}
        className="memory-item-image"
      />

      <div className="memory-item-content">

        {/* Displays the memory title */}
        <h3>{memory.title}</h3>

        {/* Displays the memory description */}
        <p>{memory.description}</p>

        {/* Displays the date of the memory */}
        <span className="memory-date">
          {memory.date}
        </span>

        {/* Calls the parent's delete function for this memory */}
        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(memory.id)}
        >
          Delete
        </button>

      </div>

    </article>
  )
}

export default MemoryItem