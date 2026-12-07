import React from 'react'
import Navbar from '../components/Home/Navbar'
import Hero from '../components/Home/Hero'
import Features from '../components/Home/Features'
function Home() {
  const user = JSON.parse(localStorage.getItem('user'));
  return (
    <>
      <Navbar />
        {user && (
        <div className="welcome-user">
          Welcome, {user.name}!
        </div>
      )}
      <Hero />
      <Features />
    </>
  )
}

export default Home;
