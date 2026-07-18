import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  const studyCards = [
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    },
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    },
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    },
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    },
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    },
    {
      title: "study with us",
      description: "Visit Our World class Facility for bSouth African Scientist and Spectrum"
    }
  ];

  return (
    <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="hero-subtitle">ALL YOU NEED TO KNOW</p>
          <h1 className="hero-title">
            <span className="title-about">ABOUT</span>
            <span className="title-harmoni">HARMONI</span>
          </h1>
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="divider">|</span>
            <span>About Us</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="about-content-section">
        <div className="content-container">
          {/* Left Side */}
          <div className="about-left">
            <p className="about-label">We are harmoni</p>
            <h2 className="about-heading">No.1 Events Management</h2>
            <button className="about-btn">Get Started</button>
          </div>

          {/* Right Side */}
          <div className="about-right">
            {/* Mission */}
            <div className="about-box">
              <h3 className="box-title">our mission</h3>
              <div className="title-underline"></div>
              <p className="box-description">
                Lorem ipsum dolor site amet the best consectetuer adipiscing elites sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat insignia the consectetuer adipiscing elit.
              </p>
              <p className="box-description italic">
                Lorem ipsum dolor site amet the best
              </p>
            </div>

            {/* Vision */}
            <div className="about-box">
              <h3 className="box-title">our vision</h3>
              <div className="title-underline"></div>
              <p className="box-description">
                Lorem ipsum dolor site amet the best consectetuer adipiscing elites sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat insignia the consectetuer adipiscing elit.
              </p>
              <p className="box-description italic">
                Lorem ipsum dolor site amet the best
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Study Section */}
      <section className="study-section">
        <div className="study-container">
          <div className="study-grid">
            {studyCards.map((card, index) => (
              <div key={index} className="study-card">
                <h3 className="study-card-title">{card.title}</h3>
                <p className="study-card-description">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default About