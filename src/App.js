import logo from './logo.svg';
import './newapp.css';

function App() {
  const foods = [
    {
      title: 'Italian Pizza',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop',
      desc: 'Cheesy and delicious handmade Italian pizza.',
    },
    {
      title: 'Burger Combo',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop',
      desc: 'Juicy burgers with crispy fries and drinks.',
    },
    {
      title: 'Pasta Special',
      image:
        'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop',
      desc: 'Creamy pasta with premium ingredients.',
    },
  ];
  return (
    <div className="website">
      {/* Navbar */}
      <header>
        <div className="logo">FOODIE</div>

        <nav>
          <a href="#home" style={{color:'#ffb400'}}>Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="nav-btn">Book Table</button>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tag">Best Restaurant In Town</p>
          
          <h1>
            Delicious Food
            <span> For Every Mood</span>
          </h1>

          <p className="hero-desc">
            Experience luxury dining with premium dishes, fresh ingredients and
            unforgettable flavors.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Order Now</button>
            <button className="secondary-btn">Explore Menu</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop"
            alt="Food"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <h2>Fresh Ingredients</h2>
          <p>Premium quality ingredients for healthy and tasty meals.</p>
        </div>

        <div className="feature-card">
          <h2>Fast Delivery</h2>
          <p>Quick and safe delivery at your doorstep.</p>
        </div>

        <div className="feature-card">
          <h2>Best Chefs</h2>
          <p>World-class chefs creating unforgettable dishes.</p>
        </div>
      </section>

      {/* Popular Menu */}
      <section className="menu" id="menu">
        <div className="section-title">
          <p>Popular Dishes</p>
          <h2>Our Special Menu</h2>
        </div>

        <div className="food-grid">
          {foods.map((food, index) => (
            <div className="food-card" key={index}>
              <img src={food.image} alt={food.title} />

              <div className="food-content">
                <h3>{food.title}</h3>
                <p>{food.desc}</p>

                <div className="food-footer">
                  <span>$19.99</span>
                  <button>Add To Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
            alt="Chef"
          />
        </div>

        <div className="about-content">
          <p className="tag">About Us</p>

          <h2>We Create Delicious Memories</h2>

          <p>
            Our restaurant combines modern ambiance, premium food and world-class
            hospitality to create unforgettable dining experiences.
          </p>

          <div className="stats">
            <div>
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>50K+</h3>
              <p>Happy Customers</p>
            </div>

            <div>
              <h3>100+</h3>
              <p>Food Items</p>
            </div>
          </div>

          <button className="primary-btn">Learn More</button>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery" id="gallery">
        <div className="section-title">
          <p>Food Gallery</p>
          <h2>Our Food Collection</h2>
        </div>

        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" alt="Gallery" />
          <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop" alt="Gallery" />
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop" alt="Gallery" />
          <img src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1200&auto=format&fit=crop" alt="Gallery" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-title">
          <p>Testimonials</p>
          <h2>What Clients Say</h2>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “Amazing food quality and excellent service. One of the best
              restaurants I’ve visited.”
            </p>
            <h4>— Alex Johnson</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “Beautiful ambiance with delicious dishes and quick delivery.”
            </p>
            <h4>— Sarah Williams</h4>
          </div>

          <div className="testimonial-card">
            <p>
              “The taste and presentation were absolutely perfect.”
            </p>
            <h4>— Michael Lee</h4>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <div className="section-title">
          <p>Reservation</p>
          <h2>Book Your Table</h2>
        </div>

        <form>
          <input type="text" placeholder="Your Name" id="name" name="name"/>
          <input type="email" placeholder="Your Email" />
          <input type="date" />
          <textarea rows="5" placeholder="Message"></textarea>
          <button className="primary-btn">Book Now</button>
        </form>
      </section>
      {/* Footer */}
      <footer>
        <div>
          <h2>FOODIE</h2>
          <p>Premium Restaurant Experience</p>
        </div>

        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
