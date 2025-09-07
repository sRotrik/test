import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiMenu, FiX, FiCalendar, FiMapPin, FiClock, FiUsers, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './App.css';
import data from './data.json';

function App() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [eventType, setEventType] = useState('All'); // 'All', 'Free', 'Paid'

  useEffect(() => {
    setEvents(data.events);
    setCategories(data.categories);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % events.filter(e => e.featured).length);
    }, 5000);
    return () => clearInterval(timer);
  }, [events]);

  const featuredEvents = events.filter(event => event.featured);
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesEventType = eventType === 'All' || 
                           (eventType === 'Free' && event.price === 'Free') ||
                           (eventType === 'Paid' && event.price !== 'Free');
    return matchesSearch && matchesCategory && matchesEventType;
  });

  const freeEvents = events.filter(event => event.price === 'Free');
  const paidEvents = events.filter(event => event.price !== 'Free');

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredEvents.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length);
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <motion.div 
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1>EventHub</h1>
          </motion.div>
          
          <div className="nav-search">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="nav-links">
            <button onClick={() => scrollToSection('home')}>Home</button>
            <button onClick={() => scrollToSection('events')}>Events</button>
            <button onClick={() => scrollToSection('categories')}>Categories</button>
            <button onClick={() => scrollToSection('about')}>About</button>
            <button className="cta-button">Get Started</button>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <button onClick={() => scrollToSection('home')}>Home</button>
              <button onClick={() => scrollToSection('events')}>Events</button>
              <button onClick={() => scrollToSection('categories')}>Categories</button>
              <button onClick={() => scrollToSection('about')}>About</button>
              <button className="cta-button">Get Started</button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section with Event Ribbon */}
      <section id="home" className="hero">
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover Amazing Events
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Find and join the best events in your city
          </motion.p>
        </div>

        {/* Event Ribbon Slider */}
        <div className="event-ribbon">
          <button className="ribbon-nav ribbon-nav-left" onClick={prevSlide}>
            <FiChevronLeft />
          </button>
          <button className="ribbon-nav ribbon-nav-right" onClick={nextSlide}>
            <FiChevronRight />
          </button>
          
          <div className="ribbon-container">
            <motion.div 
              className="ribbon-track"
              animate={{ x: -currentSlide * 100 + '%' }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              {featuredEvents.map((event, index) => (
                <motion.div 
                  key={event.id}
                  className="ribbon-slide"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => handleEventClick(event)}
                >
                  <div className="slide-image">
                    <img src={event.image} alt={event.title} />
                    <div className="slide-overlay">
                      <div className="slide-content">
                        <h3>{event.title}</h3>
                        <p>{event.description}</p>
                        <div className="slide-meta">
                          <span><FiCalendar /> {event.date}</span>
                          <span><FiMapPin /> {event.location}</span>
                          <span><FiUsers /> {event.attendees} attendees</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          <div className="ribbon-indicators">
            {featuredEvents.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            All Events
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Discover amazing events happening around you
          </motion.p>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="categories">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Browse by Category
          </motion.h2>
          
          <div className="event-type-filter">
            <button 
              className={`type-filter-btn ${eventType === 'All' ? 'active' : ''}`}
              onClick={() => setEventType('All')}
            >
              <span className="type-icon">🎫</span>
              All Events
            </button>
            <button 
              className={`type-filter-btn ${eventType === 'Free' ? 'active' : ''}`}
              onClick={() => setEventType('Free')}
            >
              <span className="type-icon">🆓</span>
              Free Events
            </button>
            <button 
              className={`type-filter-btn ${eventType === 'Paid' ? 'active' : ''}`}
              onClick={() => setEventType('Paid')}
            >
              <span className="type-icon">💳</span>
              Paid Events
            </button>
          </div>

          <div className="category-filter">
            <button 
              className={`filter-btn ${selectedCategory === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('All')}
            >
              All Categories
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.name ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.name)}
                style={{ '--category-color': category.color }}
              >
                <span className="category-icon">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          <div className="events-grid">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="event-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onClick={() => handleEventClick(event)}
              >
                <div className="card-image">
                  <img src={event.image} alt={event.title} />
                  <div className="card-overlay">
                    <span className="event-price">{event.price}</span>
                    <span className="event-category">{event.category}</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <div className="card-meta">
                    <span><FiCalendar /> {event.date}</span>
                    <span><FiClock /> {event.time}</span>
                    <span><FiMapPin /> {event.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Events Section */}
      <section className="free-events-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-icon">🆓</span>
            Free Events
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Discover amazing free events happening in your city
          </motion.p>
          
          <div className="events-grid">
            {freeEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="event-card free-event-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onClick={() => handleEventClick(event)}
              >
                <div className="card-image">
                  <img src={event.image} alt={event.title} />
                  <div className="card-overlay">
                    <span className="event-price free-price">FREE</span>
                    <span className="event-category">{event.category}</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <div className="card-meta">
                    <span><FiCalendar /> {event.date}</span>
                    <span><FiClock /> {event.time}</span>
                    <span><FiMapPin /> {event.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Paid Events Section */}
      <section className="paid-events-section">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-icon">💳</span>
            Premium Events
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Exclusive paid events with premium experiences
          </motion.p>
          
          <div className="events-grid">
            {paidEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className="event-card paid-event-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                onClick={() => handleEventClick(event)}
              >
                <div className="card-image">
                  <img src={event.image} alt={event.title} />
                  <div className="card-overlay">
                    <span className="event-price paid-price">{event.price}</span>
                    <span className="event-category">{event.category}</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                  <div className="card-meta">
                    <span><FiCalendar /> {event.date}</span>
                    <span><FiClock /> {event.time}</span>
                    <span><FiMapPin /> {event.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">About EventHub</h2>
            <p className="section-subtitle">
              Your premier destination for discovering and joining amazing events
            </p>
            <div className="about-features">
              <div className="feature">
                <h3>🎯 Discover Events</h3>
                <p>Find the perfect events that match your interests and schedule</p>
              </div>
              <div className="feature">
                <h3>🎨 Beautiful Interface</h3>
                <p>Enjoy a modern, intuitive design that makes event browsing a pleasure</p>
              </div>
              <div className="feature">
                <h3>📱 Mobile Friendly</h3>
                <p>Access all features seamlessly on any device, anywhere</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeModal}>
                <FiX />
              </button>
              
              <div className="modal-image">
                <img src={selectedEvent.image} alt={selectedEvent.title} />
              </div>
              
              <div className="modal-body">
                <h2>{selectedEvent.title}</h2>
                <p className="modal-description">{selectedEvent.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <FiCalendar />
                    <div>
                      <strong>Date</strong>
                      <span>{selectedEvent.date}</span>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <FiClock />
                    <div>
                      <strong>Time</strong>
                      <span>{selectedEvent.time}</span>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <FiMapPin />
                    <div>
                      <strong>Location</strong>
                      <span>{selectedEvent.location}</span>
                    </div>
                  </div>
                  
                  <div className="detail-item">
                    <FiUsers />
                    <div>
                      <strong>Attendees</strong>
                      <span>{selectedEvent.attendees} people</span>
                    </div>
                  </div>
                </div>

                {selectedEvent.speakers && (
                  <div className="modal-speakers">
                    <h4>Featured Speakers</h4>
                    <div className="speakers-list">
                      {selectedEvent.speakers.map((speaker, index) => (
                        <span key={index} className="speaker-tag">{speaker}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="modal-actions">
                  <button className="btn-primary">Buy Tickets - {selectedEvent.price}</button>
                  <button className="btn-secondary">Add to Calendar</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
