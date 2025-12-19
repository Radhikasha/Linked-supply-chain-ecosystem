import React from 'react';
import './AboutPage.css';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const highlights = [
    {
      title: 'Mission',
      icon: '🎯',
      description:
        'Make supply chain operations simpler, faster, and more connected with real-time visibility and automation.',
    },
    {
      title: 'Vision',
      icon: '🔭',
      description:
        'Build a linked supply chain ecosystem where every shipment, stock movement, and decision is data-driven.',
    },
    {
      title: 'What Lynkit does',
      icon: '🧩',
      description:
        'Lynkit brings tracking, inventory visibility, and transport planning into one platform so teams can collaborate with clarity.',
    },
  ];

  const capabilities = [
    {
      title: 'TrackPro – Shipment tracking',
      points: ['Live shipment status & ETAs', 'Exception alerts & delay reasons', 'Proof of delivery visibility'],
    },
    {
      title: 'StockPro – Inventory system',
      points: ['Warehouse stock accuracy', 'Inbound/outbound workflow visibility', 'Inventory analytics & audits'],
    },
    {
      title: 'RoutePro – Transport planning',
      points: ['Route optimization', 'Vehicle & trip planning', 'Cost and performance insights'],
    },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <h1 className="about-title">About Lynkit</h1>
        <p className="about-subtitle">
          Lynkit is focused on building a connected logistics and supply chain experience—where visibility, execution, and analytics work together.
        </p>
      </div>

      <div className="about-container">
        <div className="about-grid">
          {highlights.map((h) => (
            <div key={h.title} className="about-card">
              <div className="about-card-header">
                <div className="about-icon">{h.icon}</div>
                <h2 className="about-card-title">{h.title}</h2>
              </div>
              <p className="about-card-desc">{h.description}</p>
            </div>
          ))}
        </div>

        <div className="about-section">
          <h2 className="about-section-title">Core Modules</h2>
          <div className="about-modules">
            {capabilities.map((c) => (
              <div key={c.title} className="about-module">
                <div className="about-module-title">{c.title}</div>
                <ul className="about-module-list">
                  {c.points.map((p, idx) => (
                    <li key={idx} className="about-module-li">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="about-section">
          <h2 className="about-section-title">Why teams choose Lynkit</h2>
          <div className="about-bullets">
            <div className="about-bullet">Real-time visibility across warehouses, transport, and delivery</div>
            <div className="about-bullet">Reduced manual calls and faster exception resolution</div>
            <div className="about-bullet">Better KPIs using dashboards, reports, and analytics</div>
            <div className="about-bullet">Scalable setup—start small, grow as your operations grow</div>
          </div>
        </div>

        <div className="about-cta">
          <div className="about-cta-text">
            Want to know which module fits your business best?
          </div>
          <Link className="about-cta-btn" to="/resources">
            Explore Resources
          </Link>
        </div>

        <div className="about-back">
          <Link className="back-link" to="/">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
