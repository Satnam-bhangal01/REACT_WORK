import React from 'react'

const Slide = () => {
  return (
    <div>
      <div
  className="carousel carousel-auto slide"
  data-bs-ends="stop"
  id="carouselVariable"
  style={{
    "--bs-carousel-items-gap": "1rem",
  }}>
  <div className="d-flex justify-content-between align-items-center">
    <h5 className="mb-0">Mixed widths</h5>
    <div>
      <button
        className="btn-icon btn-sm"
        data-bs-slide="prev"
        data-bs-target="#carouselVariable"
        style={{
          "--bs-carousel-control-icon-width": "1rem",
        }}
        type="button">
        <span aria-hidden="true" className="carousel-icon-prev" />
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="btn-icon btn-sm"
        data-bs-slide="next"
        data-bs-target="#carouselVariable"
        style={{
          "--bs-carousel-control-icon-width": "1rem",
        }}
        type="button">
        <span aria-hidden="true" className="carousel-icon-next" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </div>
  <div className="carousel-inner">
    <div
      className="carousel-item active"
      style={{
        width: "160px",
      }}>
      <img style={{height:400 }} alt="..." className="d-block w-100 rounded-5"
       src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
    <div
      className="carousel-item"
      style={{
        width: "320px",
      }}>
      <img style={{height:400}} alt="..." className="d-block w-100 rounded-5"
       src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
    <div
      className="carousel-item"
      style={{
        width: "220px",
      }}>
      <img style={{height:400 }} alt="..." className="d-block w-100 rounded-5"
       src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
    <div
      className="carousel-item"
      style={{
        width: "380px",
      }}>
      <img style={{height:400 }} alt="..." className="d-block w-100 rounded-5"
       src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
    <div
      className="carousel-item"
      style={{
        width: "200px",
      }}>
      <img style={{height:400 }} alt="..." className="d-block w-100 rounded-5" 
      src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
    <div
      className="carousel-item"
      style={{
        width: "300px",
      }}>
      <img style={{height:400 }} alt="..." className="d-block w-100 rounded-5"
       src="https://media.istockphoto.com/id/900301626/photo/brown-wooden-shelfs-fully-packed-with-books-in-a-library.webp?a=1&b=1&s=612x612&w=0&k=20&c=FsjmUQIst_dufyDSK0QrRyBbJ3v0Ow923COYUg1Tm3g=" />
    </div>
  </div>
</div>
    </div>
  )
}

export default Slide
