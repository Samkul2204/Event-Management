import React from 'react'
import './Gallery.css'
import { useNavigate } from 'react-router-dom'

import image1 from '../../assets/event1.webp'
import image2 from '../../assets/event2.webp'
import image3 from '../../assets/event3.jpg'
import image4 from '../../assets/event4.webp'
import image5 from '../../assets/event5.webp'
import image6 from '../../assets/event6.jpg'

const Gallery = () => {

  const navigate = useNavigate()

  const images = [
    {
      id: 1,
      image: image1,
      title: 'Cricket Tournament'
    },

    {
      id: 2,
      image: image2,
      title: 'Office Celebration'
    },

    {
      id: 3,
      image: image3,
      title: 'Christmas Party'
    },

    {
      id: 4,
      image: image4,
      title: 'Food Festival'
    },

    {
      id: 5,
      image: image5,
      title: 'Garba Night'
    },

    {
      id: 6,
      image: image6,
      title: 'Music Concert'
    }
  ]

  return (

    <div className="gallery-page">

      {/* Hero Section */}
      <div className="gallery-hero">

        <div className="gallery-overlay">

          <h1>Our Gallery</h1>

          <p>
            Explore beautiful memories from our amazing events
          </p>

        </div>

      </div>


      {/* Gallery Grid */}
      <div className="gallery-container">

        {images.map((item) => (

          <div className="gallery-card" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
              className="gallery-image"
            />

            <div className="gallery-content">

              <h2>{item.title}</h2>

            </div>

          </div>

        ))}

      </div>


      {/* Bottom Button */}
      <div className="gallery-button-container">

        <button
          className="gallery-button"
          onClick={() => navigate('/events')}
        >
          Explore Events
        </button>

      </div>

    </div>
  )
}

export default Gallery