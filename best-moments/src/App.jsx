import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import Footer from './components/Footer/Footer'

import Home from './pages/Home'
import BabyProfile from './pages/BabyProfile'
import AddMemory from './pages/AddMemory'
import Gallery from './pages/Gallery'
import About from './pages/About'

import './App.css'

function App() {

  // Stores the baby's profile information
  const [babyProfile, setBabyProfile] = useState(null)

  // Stores all memories added by the user
  const [memories, setMemories] = useState([])

  // Tracks whether the mobile navigation menu is open
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="app-layout">

       
      <Header 
        onMenuClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <div className="app-body">
        
        <Sidebar 
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <main className="app-content">

          <Routes>

            <Route path="/" element={<Home />} />

            {/* Passes the profile-saving function to BabyProfile */}
            <Route
              path="/profile"
              element={
                <BabyProfile
                  onProfileSave={setBabyProfile}
                />
              }
            />

            {/* Passes the new memory to the parent App component */}
            <Route
              path="/add-memory"
              element={
                <AddMemory
                  onMemorySave={(memory) =>
                    setMemories((previousMemories) => [
                      ...previousMemories,
                      memory
                    ])
                  }
                />
              }
            />

            {/* Passes profile and memories to Gallery */}
            <Route
              path="/gallery"
              element={
                <Gallery
                  babyProfile={babyProfile}
                  memories={memories}
                  onMemoryDelete={(memoryId) => {
                   // Keeps every memory except the one selected for deletion
                   setMemories((previousMemories) =>
                     previousMemories.filter(
                       (memory) => memory.id !== memoryId
                      )
                    )
                  }}
                />
              }
            />

            <Route path="/about" element={<About />} />

          </Routes>

        </main>

      </div>

      <Footer />

    </div>
  )
}

export default App
