import { div } from 'framer-motion/client'
import React from 'react'

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";



const App = () => {
  return (
    <>
    <Navbar />
    <main className="pt-10">
        <Hero />
      </main>
  
  </>
    
  )
}

export default App
