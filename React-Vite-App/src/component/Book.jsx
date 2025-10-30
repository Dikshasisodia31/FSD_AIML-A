import React from 'react'
import '../App.css'
const Book = () => {
    function handleClick(){
        alert("Book added successfully");
    }
  return (
    <div className="book-list">
    <div className='card'>
      <img src="https://c8.alamy.com/comp/C0C112/front-cover-of-an-a-level-physics-textbook-C0C112.jpg" width="200" height="200" className='image'></img>
      <h3>Title:Physics</h3>
      <h4>Price : Rs.453</h4>
      <button onClick={handleClick}>Add to cart</button>
    </div>
    </div>
  )
}

export default Book
