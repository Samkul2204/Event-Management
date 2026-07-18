import React, { useState, useEffect } from 'react';
import './Home.css';

import heroBackground from '../../assets/bg.jpg';

const Home = () => {

  const [loggedInUser, setLoggedInUser] = useState(null);

  // load user
  useEffect(() => {

    const user = localStorage.getItem(
      'loggedInUser'
    );

    if (user) {

      setLoggedInUser(
        JSON.parse(user)
      );

    }

  }, []);

  // greeting
  const getGreeting = () => {

    const hour = new Date().getHours();

    if (hour < 12) {

      return 'Good Morning';

    }

    if (hour < 18) {

      return 'Good Afternoon';

    }

    return 'Good Evening';

  };

  // services
  const services = [

    {
      title: "Photography",
      description:
        "A team of professional photographers ready to capture your best moments."
    },

    {
      title: "Videography",
      description:
        "Professional cinematic video production for every event."
    },

    {
      title: "Event Planning",
      description:
        "Custom event planning and coordination tailored to your needs."
    },

    {
      title: "Home Decoration",
      description:
        "Beautiful decorations designed to match your style and event."
    }

  ];

  return (

    <main className="home-page">

      {/* Greeting */}
      {loggedInUser && (

        <section className="greeting-section">

          <div className="greeting-content">

            <span className="greeting-emoji">
              👋
            </span>

            <h2 className="greeting-text">

              {getGreeting()},

              <span className="greeting-name">

                {
                  loggedInUser.fullName ||
                  loggedInUser.email ||
                  "User"
                }

              </span>

              !

            </h2>

          </div>

        </section>

      )}

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1 className="home-title">
            One Stop Event Planet
          </h1>

          <p id="home-subtitle">
            Plan unforgettable events with Harmoni.
          </p>

          <p id="home-description">
            Create, manage, and grow your events
            with our modern event management platform.
          </p>

          <div className="home-cta">

            <input
              type="email"
              placeholder="Enter your email"
              id="email-input"
            />

            <button>
              Get Started
            </button>

          </div>

        </div>

      </section>

      {/* Content */}
      <section className="content-block">

        {/* About */}
        <h2 className="section-heading">
          What is Harmoni Event?
        </h2>

        <p className="section-copy">

          Harmoni Event is a modern event management
          platform designed to help you organize,
          manage, and celebrate unforgettable moments.

        </p>

        {/* Features */}
        <h2 className="section-heading">
          Your Event Beyond Imagination
        </h2>

        <div className="feature-grid">

          <article className="feature-card">

            <h3>
              Chatbots
            </h3>

            <p>
              Smart assistant support for better
              event experience and instant help.
            </p>

          </article>

          <article className="feature-card">

            <h3>
              Knowledgebase
            </h3>

            <p>
              Learn event planning with guides,
              resources, and event management tips.
            </p>

          </article>

          <article className="feature-card">

            <h3>
              Education
            </h3>

            <p>
              Improve your event planning skills
              through professional guidance.
            </p>

          </article>

        </div>

        {/* Services */}
        <h2 className="section-heading planning-heading">

          Harmoni Event Management Services

        </h2>

        <div className="plan-section">

          <div className="plan-description">

            <p className="plan-text">

              We are dedicated to creating
              memorable experiences for birthdays,
              weddings, parties, corporate events,
              and special occasions.

            </p>

          </div>

          <div className="services-wrapper">

            <div className="services-titles">

              {services.map((service, index) => (

                <div
                  key={index}
                  className="service-bullet"
                >

                  <h4 className="service-title">

                    {service.title}

                  </h4>

                </div>

              ))}

            </div>

            <div className="services-descriptions">

              {services.map((service, index) => (

                <div
                  key={index}
                  className="service-bullet"
                >

                  <p className="service-description">

                    {service.description}

                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

    </main>

  );

};

export default Home;