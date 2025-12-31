import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'

function App() {
  return (
    <>
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 mt-40">
        <Outlet />
      </main>
      <Footer />
    </div>
    </>
  )
}
export default App
