
function A() {
  return (
    <div className="website">

      {/* Navbar */}
      <nav className="navbar">
        <h2>Food Point</h2>
        <div>
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to <span>Food Point</span></h1>
          <h2>Fresh & Delicious Food</h2>
          <p>Enjoy delicious food with your family and friends!</p>
          <button>Order Now</button>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>Why Choose Us?</h2>
        <p>Fresh Ingredients | Expert Chefs | Fast Delivery</p>
      </section>

      {/* Menu */}
      <h1 className="menu-title" id="menu">Our Special Menu</h1>

      <div className="food-container">

        <div className="food-card">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80" alt="Pizza"/>
          <h2>Pizza</h2>
          <p>₹199</p>
          <button>Add to Cart</button>
        </div>

        <div className="food-card">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80" alt="Burger"/>
          <h2>Burger</h2>
          <p>₹149</p>
          <button>Add to Cart</button>
        </div>

        <div className="food-card">
          <img src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80" alt="Pasta"/>
          <h2>Pasta</h2>
          <p>₹179</p>
          <button>Add to Cart</button>
        </div>

        <div className="food-card">
          <img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80" alt="French Fries"/>
          <h2>French Fries</h2>
          <p>₹99</p>
          <button>Add to Cart</button>
        </div>

      </div>

      {/* Footer */}
      <footer id="contact">
        <h2>Food Point</h2>
        <p>Fresh & Delicious Food</p>
        <p>© 2026 Food Point | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default A;
