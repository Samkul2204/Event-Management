import React, { useState } from 'react'
import './Events.css'

import banner from '../../assets/bg.jpg'

import image1 from '../../assets/event1.jpg'
import image2 from '../../assets/event2.webp'
import image3 from '../../assets/event3.jpg'
import image4 from '../../assets/event4.webp'
import image5 from '../../assets/event5.webp'
import image6 from '../../assets/event6.jpg'

const Events = () => {

  const [selectedEvent, setSelectedEvent] = useState(null)
const events = [
    {
      id: 1,
      image: image1,
      title: 'Cricket',
      description:
        'Enjoy exciting cricket tournaments with your friends and team members. Compete in thrilling matches across multiple formats including T20 and One Day games on professionally maintained grounds.',
      includes: ['Ground booking', 'Equipment', 'Umpire', 'Refreshments'],
    },
    {
      id: 2,
      image: image2,
      title: 'Office Party',
      description:
        'Celebrate success and happiness together in fun office parties. A perfect blend of entertainment, team bonding activities, and great food to make every occasion memorable.',

      includes: ['Venue decoration', 'DJ & Music', 'Buffet dinner', 'Photo booth'],
    },
    {
      id: 3,
      image: image3,
      title: 'Christmas Event',
      description:
        'Special Christmas celebration with gifts, music and fun activities for all ages. Enjoy the festive spirit with carols, secret Santa, and a magical evening full of cheer.',

      includes: ['Secret Santa gifts', 'Live carols', 'Christmas dinner', 'Decor & lights'],
    },
    {
      id: 4,
      image: image4,
      title: 'Food Zone',
      description:
        'Taste delicious foods, snacks and desserts from different cuisines around the world. A gastronomic journey with live cooking stations, food competitions, and gourmet tastings.',

      includes: ['30+ food stalls', 'Live cooking', 'Dessert corner', 'Beverage counter'],
    },
    {
      id: 5,
      image: image5,
      title: 'Garba Night',
      description:
        'Dance and enjoy traditional Garba with live music and colorful outfits in a vibrant festive atmosphere. Celebrate Navratri with folk performances, dandiya, and cultural programs.',

      includes: ['Live folk music', 'Dandiya sticks', 'Traditional attire contest', 'Prasad & dinner'],
    },
    {
      id: 6,
      image: image6,
      title: 'Music Concert',
      description:
        'Experience live concerts and amazing performances by talented artists. From classical to contemporary, enjoy an unforgettable night of music under the stars.',

      includes: ['Live band', 'VIP seating', 'Meet & greet', 'Merchandise'],
    },
  ]
  
  return (
    <div className="events-page">

      {/* Banner */}
      <div className="events-banner-wrapper">

        <img
          src={banner}
          alt="Events Banner"
          className="events-banner"
        />

        <div className="events-overlay">

          <h1>Our Events</h1>

          <p>Click on any event to view details</p>

        </div>

      </div>

      {/* Event Grid */}
      <div className="events-container">

        {events.map((event) => (

          <div
            className="event-card"
            key={event.id}
            onClick={() => setSelectedEvent(event)}
          >

            <img
              src={event.image}
              alt={event.title}
              className="event-image"
            />

            <div className="event-content">

              <h2>{event.title}</h2>

              <p>{event.price}</p>

            </div>

          </div>

        ))}

      </div>

      {/* Modal */}
      {selectedEvent && (

        <div className="modal-overlay">

          <div className="modal-box">

            <button
              className="close-btn"
              onClick={() => setSelectedEvent(null)}
            >
              ×
            </button>

            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="modal-image"
            />

            <h2>{selectedEvent.title}</h2>

            <p className="modal-price">
              {selectedEvent.price}
            </p>

            <p className="modal-description">
              {selectedEvent.description}
            </p>

            <button className="book-btn">
              Book Now
            </button>

          </div>

        </div>

      )}

    </div>
  )
}

export default Events