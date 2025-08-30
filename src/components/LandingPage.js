import React, { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faFacebook, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import "./LandingPage.css";

function Header({ menuOpen, setMenuOpen }) {
  const links = ["Home", "Products", "About", "Contact"];

  return (
    <header className="header">
      <div className="logo">🛋Furnicrafts</div>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        {links.map((link, i) => (
          <a key={i} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
            {link}
          </a>
        ))}
      </nav>
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const products = [
    { name: "Luxury Velvet Sofa", img: "/images/sofa.jpg" },
    { name: "Minimalist Dining Set", img: "/images/dining.jpg" },
    { name: "Modern King Bed", img: "/images/bed.jpg" },
    { name: "Cozy Armchair", img: "/images/armchair.jpg" },
    { name: "Elegant Coffee Table", img: "/images/coffeetable.jpg" },
    { name: "Classic Wooden Chair", img: "/images/woodenchair.jpg" },
    { name: "Scandinavian Sideboard", img: "/images/sideboard.jpg" },
    { name: "Chic Lounge Set", img: "/images/lounge.jpg" },
    { name: "Vintage Bookshelf", img: "/images/bookshelf.jpg" },
    { name: "Outdoor Patio Set", img: "/images/patio.jpg" },
    { name: "Rock Cupboard", img: "/images/cupboard.jpg" },
    { name: "Wood Interior", img: "/images/wood intirier.jpg" },
  ];

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  return (
    <div>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* HERO */}
      <section id="home" className="hero">
        <motion.div className="hero-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          <motion.h1 initial="hidden" animate="visible" style={{ display: "flex", overflow: "hidden" }}>
            {"Modern Furniture".split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: index * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, type: "spring", stiffness: 100 }}>
            Where Comfort Meets Style
          </motion.p>

          <motion.button className="shop-btn" whileHover={{ scale: [1, 1.1, 1.05, 1], rotate: [0, 2, -2, 0] }} transition={{ duration: 0.6 }}>
            Explore Collection
          </motion.button>
        </motion.div>
      </section>

      {/* PRODUCTS */}
      <motion.section id="products" className="products" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp}>Our Collection</motion.h2>
        <div className="product-grid">
          {products.map((item, index) => (
            <motion.div
              key={index}
              className="product-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 12, delay: index * 0.15 }}
              whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
            >
              <div className="product-img-wrapper">
                <img src={item.img} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section id="about" className="about-section" variants={fadeLeft} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="about-text">
          <h2>About Our Craft</h2>
       <p>
  At <span className="brand-name">Royal Woods</span>, we believe furniture is more than just a product — it’s an experience. Each piece combines comfort, elegance, and timeless craftsmanship. We carefully select the finest premium wood for every creation, and our artisans hand-finish every detail with passion and precision, resulting in furniture that transforms your space into a stylish and inviting home.
</p>

          <button className="about-btn">Discover Our Story</button>
        </div>
      </motion.section>

      {/* FEATURES */}
      <motion.section className="features" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 className="features-title" variants={fadeUp}>Why Choose Us?</motion.h2>
        <div className="feature-list">
          {[
            { icon: "🚚", title: "Free Fast Delivery", text: "Get your orders delivered quickly and at no extra cost." },
            { icon: "🪵", title: "Premium Quality Wood", text: "We use only the finest, sustainably sourced materials." },
            { icon: "💳", title: "Secure Payments", text: "Your transactions are safe with our encrypted payment system." },
          ].map((feat, i) => (
            <motion.div
              key={i}
              className="feature-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: i * 0.2 }}
              whileHover={{ scale: 1.1, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
            >
              <div className="feature-icon-wrapper">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* FOOTER */}
      <motion.footer id="contact" className="footer" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <div className="footer-container">
          <div className="footer-brand">
            <h3>Furnicrafts</h3>
            <p>Making homes beautiful since 1995.</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#about">About</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>📧 info@furnicraft.com</p>
            <p>📞 +91 98765 43210</p>
            <p>📍 123 Royal Street, Bengaluru, India</p>
          </div>

          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faInstagram} size="2x" />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faFacebook} size="2x" />
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faWhatsapp} size="2x" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Elegance Furniture. All Rights Reserved.
        </div>
      </motion.footer>
    </div>
  );
}
