import React from 'react'
import Book from './component/Book'
import Header from './component/header'
import Footer from './component/footer'
import './App.css'
const App = () => {
  return (
    <div>
      <Header/>
      <div className="book-cntr">
      <Book/>
      <Book/>
      <Book/>
      </div>
      <Footer/>
    </div>
  )
}

export default App
