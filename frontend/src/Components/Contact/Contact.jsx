import React, { useState } from 'react'
import './Contact.css'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }


  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(formData)

    setSubmitted(true)


    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    })

    setTimeout(() => {
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="contact-page">

      <div className="contact-container">


        <div className="contact-info">

          <h1>Contact Us</h1>

          <p>
            We'd love to hear from you.
            Feel free to contact us anytime with
            your questions, suggestions, or feedback.
          </p>

          <div className="contact-details">

            <div className="detail-box">
              <h3>Email</h3>
              <p>support@example.com</p>
            </div>

            <div className="detail-box">
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>

            <div className="detail-box">
              <h3>Location</h3>
              <p>Ahmedabad, Gujarat</p>
            </div>

          </div>

        </div>

        <div className="contact-form-box">

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

            {submitted && (
              <p className="success-message">
                Message sent successfully!
              </p>
            )}

          </form>

        </div>

      </div>

    </div>
  )
}

export default Contact