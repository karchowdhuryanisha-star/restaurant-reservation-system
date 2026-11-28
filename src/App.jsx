import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollToBooking = () => {
    document.getElementById('reservation')?.scrollIntoView({
      behavior: 'smooth'
    })
    setMenuOpen(false)
  }

  return (
    <div className="website">

     <nav className="navbar">
  <div className="logo">
    🍷 <span>LA</span> CUCINA
  </div>

  <div className={`nav-links ${menuOpen ? "active" : ""}`}>
    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#menu" onClick={() => setMenuOpen(false)}>Our Menu</a>
    <a href="#reservation" onClick={() => setMenuOpen(false)}>Reservation</a>
  </div>

  <button className="nav-book-btn" onClick={scrollToBooking}>
    Book a Table
  </button>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-overlay">
          <p className="subtitle">WELCOME TO LA CUCINA</p>

          <h1>
            Experience The <br />
            Art Of <span>Fine Dining</span>
          </h1>

          <p className="hero-description">
            Discover extraordinary flavors, beautiful moments,
            and unforgettable dining experiences.
          </p>

          <button className="hero-button" onClick={scrollToBooking}>
            Reserve Your Table →
          </button>

          <div className="hero-info">
            <div>
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>50+</h3>
              <p>Special Dishes</p>
            </div>

            <div>
              <h3>4.9★</h3>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="Beautiful restaurant dining experience"
          />
        </div>

        <div className="about-content">
          <p className="subtitle">OUR STORY</p>

          <h2>
            A Journey Of <span>Delicious</span> Flavours
          </h2>

          <p>
            At La Cucina, we believe every meal tells a story.
            Our chefs combine fresh ingredients, creativity,
            and passion to create unforgettable dishes.
          </p>

          <p>
            Enjoy a warm atmosphere, exceptional hospitality,
            and an experience worth remembering.
          </p>

          <button className="dark-button" onClick={scrollToBooking}>
            Discover Our Experience →
          </button>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section" id="menu">
        <p className="subtitle">OUR SPECIALITIES</p>

        <h2>Explore Our Popular Dishes</h2>

        <div className="food-container">

          <div className="food-card">
            <img
              src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
              alt="Italian pasta"
            />
            <h3>Italian Pasta</h3>
            <p>Fresh pasta with delicious herbs and sauce.</p>
          </div>

          <div className="food-card">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
              alt="Italian pizza"
            />
            <h3>Classic Pizza</h3>
            <p>Delicious pizza with fresh ingredients.</p>
          </div>

          <div className="food-card">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
              alt="Fresh salad"
            />
            <h3>Fresh Salad</h3>
            <p>A refreshing combination of healthy ingredients.</p>
          </div>

        </div>
      </section>

      {/* Reservation Section */}
      <section className="reservation-section" id="reservation">

        <div className="reservation-info">
          <p className="subtitle">MAKE A RESERVATION</p>

          <h2>
            Book Your Table For An <span>Unforgettable</span> Experience
          </h2>

          <p>
            Plan your perfect dining experience with us.
            Choose your preferred date, time, and number of guests.
          </p>

          <div className="contact-info">
            <p>📍 Location: Kolkata, India</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>🕒 Opening: 11 AM – 11 PM</p>
          </div>
        </div>

        <form
          className="reservation-form"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Thank you! Your reservation request has been submitted.')
            e.target.reset()
          }}
        >
          <h2>Reserve Your Table</h2>

          <input
            type="text"
            placeholder="Your Full Name"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            required
          />

          <div className="form-row">
            <input type="date" min={new Date().toISOString().split('T')[0]} required />
            <input type="time" required />
          </div>

          <select defaultValue="" required>
            <option value="" disabled>Select Guests</option>
            <option value="1">1 Person</option>
            <option value="2">2 People</option>
            <option value="3">3 People</option>
            <option value="4">4 People</option>
            <option value="5">5 People</option>
            <option value="6">6 People</option>
          </select>

          <textarea placeholder="Special Requests (Optional)" rows="3" />

          <button type="submit">
            Confirm Reservation →
          </button>
        </form>

      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>🍷 LA CUCINA</h2>
        <p>Where Every Meal Becomes A Memory.</p>
        <p>© 2026 La Cucina. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App