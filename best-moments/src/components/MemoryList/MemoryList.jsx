import MemoryItem from '../MemoryItem/MemoryItem'
import './MemoryList.css'

// This component receives an array of memories through props
function MemoryList({ memories }) {

  // Show a message if there are no memories
  if (memories.length === 0) {
    return (
      <p className="no-memories">
        No memories added yet. Start saving your baby's special moments! ♡
      </p>
    )
  }

  return (
    <div className="memory-list">

      {/* Loop through the memories array and display each memory */}
      {memories.map((memory) => (
        <MemoryItem
          key={memory.id}
          memory={memory}
        />
      ))}

    </div>
  )
}

export default MemoryList
