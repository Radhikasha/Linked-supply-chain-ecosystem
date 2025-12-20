import React, { useState, useEffect, useRef } from 'react';
import './LandingPage.css';
import { Link, useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isIndustriesDropdownOpen, setIsIndustriesDropdownOpen] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: ''
  });
  const modalRef = useRef(null);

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
      if (showDemoModal && modalRef.current && !modalRef.current.contains(event.target) && !event.target.closest('.nav-cta')) {
        setShowDemoModal(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSolutionsDropdownOpen, isProductsDropdownOpen, showDemoModal]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    
    // Navigate to dashboard and pass the user's name in the state
    navigate('/dashboard', { state: { userName: formData.name || 'User' } });
    
    // Close the appropriate modal
    if (showDemoModal) setShowDemoModal(false);
    if (showSignupModal) setShowSignupModal(false);
    
    // Reset form
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      interest: '',
    });
  };

  const handleStartTrial = () => {
    setShowSignupModal(true);
  };

  const handleWatchDemo = () => {
    setShowVideoModal(true);
  };

  const closeModal = () => {
    setShowDemoModal(false);
    setShowVideoModal(false);
    setShowSignupModal(false);
  };

  const products = [
    { name: "Lynkit WMS", icon: "📦", description: "Warehouse Management" },
    { name: "Lynkit TMS", icon: "🚚", description: "Transport Management" },
    { name: "Lynkit FMS", icon: "🚛", description: "Fleet Management" },
    { name: "Lynkit LMD", icon: "📦➡️", description: "Last Mile Delivery" },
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
            <button className="nav-cta" onClick={() => setShowDemoModal(true)}>Request Demo</button>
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
              <button className="cta-primary" onClick={handleStartTrial}>Start Free Trial</button>
              <button className="cta-secondary" onClick={handleWatchDemo}>Watch Demo</button>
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

      {/* Video Demo Modal */}
      {showVideoModal && (
        <div className="modal-overlay">
          <div className="demo-modal video-modal" ref={modalRef}>
            <div className="modal-header">
              <h2>Watch Our Demo</h2>
              <button className="close-modal" onClick={closeModal}>×</button>
            </div>
            <div className="video-container">
              {/* Replace this with your actual video embed code */}
              <div className="video-embed-container">
                <iframe 
                  width="100%" 
                  height="400" 
                  src="https://www.youtube.com/embed/4OPvn69NW4s?autoplay=1" 
                  title="Product Demo" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
                <div className="video-fallback">
                  <p>Having trouble viewing the video? </p>
                  <a href="https://www.youtube.com/watch?v=4OPvn69NW4s" target="_blank" rel="noopener noreferrer">
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="modal-overlay">
          <div className="demo-modal" ref={modalRef}>
            <div className="modal-header">
              <h2>Start Your Free Trial</h2>
              <button className="close-modal" onClick={closeModal}>×</button>
            </div>
            <p className="modal-subtitle">Create your account to start your free 14-day trial. No credit card required.</p>
            <form onSubmit={handleSubmit} className="demo-form">
              <div className="form-group">
                <label htmlFor="signup-name">Full Name *</label>
                <input
                  type="text"
                  id="signup-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="signup-email">Work Email *</label>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="signup-company">Company Name *</label>
                <input
                  type="text"
                  id="signup-company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="signup-password">Create Password *</label>
                <input
                  type="password"
                  id="signup-password"
                  name="password"
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Start Free Trial</button>
              <p className="privacy-notice">By signing up, you agree to our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.</p>
            </form>
          </div>
        </div>
      )}

      {/* Demo Request Modal */}
      {showDemoModal && (
        <div className="modal-overlay">
          <div className="demo-modal" ref={modalRef}>
            <div className="modal-header">
              <h2>Request a Demo</h2>
              <button className="close-modal" onClick={closeModal}>×</button>
            </div>
            <p className="modal-subtitle">Fill out the form below and our team will contact you shortly to schedule a demo.</p>
            
            <form onSubmit={handleSubmit} className="demo-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="company">Company Name *</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone Number (Optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="interest">What are you interested in? *</label>
                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select an option</option>
                  <option value="warehouse">Warehouse Management</option>
                  <option value="transport">Transport Management</option>
                  <option value="fleet">Fleet Management</option>
                  <option value="lastmile">Last Mile Delivery</option>
                  <option value="analytics">Analytics & Reporting</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <button type="submit" className="submit-btn">Request Demo</button>
              
              <p className="privacy-notice">
                By submitting this form, you agree to our <a href="/privacy">Privacy Policy</a> and 
                consent to being contacted by our team.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
