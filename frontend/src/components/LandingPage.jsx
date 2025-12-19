import React, { useState, useEffect } from 'react';
import './LandingPage.css';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isIndustriesDropdownOpen, setIsIndustriesDropdownOpen] = useState(false);

  const slides = [
    {
      title: "Connected Supply Chain",
      subtitle: "Seamlessly integrate every node of your logistics network",
      description: "Real-time visibility across warehouses, transportation, and delivery networks"
    },
    {
      title: "Smart Warehouse Management",
      subtitle: "AI-powered inventory optimization and automation",
      description: "Reduce costs by 30% with intelligent warehouse operations"
    },
    {
      title: "Fleet Intelligence",
      subtitle: "Optimize routes, reduce fuel consumption, increase efficiency",
      description: "Complete fleet management with predictive maintenance and real-time tracking"
    },
    {
      title: "Last Mile Excellence",
      subtitle: "Transform your delivery experience with smart routing",
      description: "95% on-time delivery rate with automated dispatch and customer communication"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isSolutionsDropdownOpen && !event.target.closest('.nav-dropdown')) {
        setIsSolutionsDropdownOpen(false);
      }
      if (isProductsDropdownOpen && !event.target.closest('.products-dropdown')) {
        setIsProductsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isSolutionsDropdownOpen, isProductsDropdownOpen]);

  const products = [
    { name: "Lynkit WMS", icon: "🏭", description: "Warehouse Management" },
    { name: "Lynkit TMS", icon: "🚚", description: "Transport Management" },
    { name: "Lynkit FMS", icon: "📦", description: "Fleet Management" },
    { name: "Lynkit LMD", icon: "📍", description: "Last Mile Delivery" },
    { name: "Lynkit Analytics", icon: "📊", description: "Business Intelligence" },
    { name: "Lynkit API", icon: "🔗", description: "Integration Platform" }
  ];

  return (
    <div className="landing-page">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="logo-icon">
              <span className="logo-text">Lynkit</span>
            </div>
          </div>
          
          <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <div className="nav-dropdown">
              <button 
                className="nav-link dropdown-toggle"
                onClick={() => setIsSolutionsDropdownOpen(!isSolutionsDropdownOpen)}
              >
                Solutions
                <span className={`dropdown-arrow ${isSolutionsDropdownOpen ? 'open' : ''}`}>▼</span>
              </button>
              <div className={`dropdown-menu ${isSolutionsDropdownOpen ? 'show' : ''}`}>
                <a href="#logistics" className="dropdown-item">Logistics Management</a>
                <a href="#warehouse" className="dropdown-item">Warehouse Management</a>
                <a href="#inventory" className="dropdown-item">Inventory Tracking</a>
                <a href="#orders" className="dropdown-item">Order Management</a>
                <a href="#analytics" className="dropdown-item">Analytics & Reports</a>
              </div>
            </div>
            <div className="products-dropdown">
              <button 
                className="nav-link dropdown-toggle"
                onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
              >
                Products
                <span className={`dropdown-arrow ${isProductsDropdownOpen ? 'open' : ''}`}>▼</span>
              </button>
              <div className={`dropdown-menu ${isProductsDropdownOpen ? 'show' : ''}`}>
                {products.map((product, index) => (
                  <a href="#product" key={index} className="dropdown-item product-item">
                    <span className="product-icon">{product.icon}</span>
                    <div className="product-info">
                      <span className="product-name">{product.name}</span>
                      <span className="product-desc">{product.description}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <Link to="/industries" className="nav-link">Industries</Link>
            <Link to="/resources" className="nav-link">Resources</Link>
            <Link to="/about" className="nav-link">About</Link>
            <button className="nav-cta">Request Demo</button>
          </div>
          
          <div className="nav-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="animated-gradient"></div>
          <div className="supply-chain-animation">
            {/* Animated supply chain nodes */}
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`node node-${i + 1}`}>
                <div className="node-pulse"></div>
                <span className="node-label">{['Factory', 'Warehouse', 'Distribution', 'Transport', 'Hub', 'Delivery', 'Customer', 'Analytics'][i]}</span>
              </div>
            ))}
            {/* Connection lines */}
            {[...Array(7)].map((_, i) => (
              <div key={i} className={`connection-line line-${i + 1}`}></div>
            ))}
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-main">Linked Supply Chain</span>
              <span className="title-subtitle">Ecosystem</span>
            </h1>
            <p className="hero-description">
              Transform your logistics with our integrated platform connecting warehouses, 
              transportation, and delivery networks in real-time.
            </p>
            <h3 className="hero-suite-title">Complete Supply Chain Suite</h3>
            <div className="product-showcase">
              <div className="products-grid">
                {products.map((product, index) => (
                  <div key={index} className="product-card">
                    <div className="product-icon">{product.icon}</div>
                    <h4 className="product-name">{product.name}</h4>
                    <p className="product-desc">{product.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Enterprise Clients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2M+</span>
                <span className="stat-label">Daily Shipments</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
            <div className="hero-actions">
              <button className="cta-primary">Start Free Trial</button>
              <button className="cta-secondary">Watch Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="feature-tabs">
            {slides.map((slide, index) => (
              <button
                key={index}
                className={`feature-tab ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              >
                {slide.title.split(' ')[0]}
              </button>
            ))}
          </div>
          
          <div className="feature-content">
            <div className="feature-text">
              <h2>{slides[currentSlide].title}</h2>
              <h3>{slides[currentSlide].subtitle}</h3>
              <p>{slides[currentSlide].description}</p>
              <button className="feature-cta">Learn More</button>
            </div>
            <div className="feature-visual">
              <div className={`visual-animation visual-${currentSlide + 1}`}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
