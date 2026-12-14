import MemoryItem from '../MemoryItem/MemoryItem'
import './MemoryList.css'

// This component receives an array of memories through props
function MemoryList({ memories, onDelete }) {

  // Show a message if there are no memories
//   if (memories.length === 0) {
//     return (
//       <p className="no-memories">
//         No memories added yet. Start saving your baby's special moments! ♡
//       </p>
//     )
//   }

  return (
    <div className="memory-list">

      {/* Display a message when there are no memories */}
      {memories.length === 0 ? (
        <p>No memories added yet. Start saving your special moments!</p>
      ) : (

        /* Display each memory using the reusable MemoryItem component */
        memories.map((memory) => (
          <MemoryItem
            key={memory.id}
            memory={memory}
            onDelete={onDelete}
          />
        ))

      )}

    </div>
  )
}

export default MemoryList
