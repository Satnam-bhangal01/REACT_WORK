import React from 'react'

const Cards = () => {
  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent:'space-evenly'
      }}>
      <div
  className="card"
  style={{
    width: "18rem",
    
  }}>
  <div className="card-body">
    <img style={{height: 250}} alt="..." className="card-img" src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    <h5 className="mt-2 mb-0">Image within the body</h5>
    <p className="card-text fg-2">
      Some quick example text to build on the card title and make up the bulk of
      the card’s content.
    </p>
    <small className="fg-3">Last updated 3 mins ago</small>
  </div>
</div>
<div
  className="card"
  style={{
    width: "18rem",
  }}>
  <div className="card-body">
    <img style={{height: 250}} alt="..." className="card-img" src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    <h5 className="mt-2 mb-0">Image within the body</h5>
    <p className="card-text fg-2">
      Some quick example text to build on the card title and make up the bulk of
      the card’s content.
    </p>
    <small className="fg-3">Last updated 3 mins ago</small>
  </div>
</div>
<div
  className="card"
  style={{
    width: "18rem",
  }}>
  <div className="card-body">
    <img style={{height: 250}} alt="..." className="card-img" src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    <h5 className="mt-2 mb-0">Image within the body</h5>
    <p className="card-text fg-2">
      Some quick example text to build on the card title and make up the bulk of
      the card’s content.
    </p>
    <small className="fg-3">Last updated 3 mins ago</small>
  </div>
</div>
</div>
    </div>
    
  )
}

export default Cards
