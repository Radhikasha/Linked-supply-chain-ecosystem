import React from 'react';
import './IndustriesPage.css';
import { Link } from 'react-router-dom';

const IndustriesPage = () => {
  const industries = [
    {
      title: 'Retail',
      icon: '🛍️',
      points: [
        'Store-to-door visibility across distribution and outlets',
        'Automated replenishment and inventory accuracy',
        'Faster order fulfillment with real-time tracking',
      ],
    },
    {
      title: 'E-commerce',
      icon: '🛒',
      points: [
        'End-to-end order tracking and exception handling',
        'Smarter last-mile planning and delivery performance',
        'Returns (RTO/RTV) visibility and analytics',
      ],
    },
    {
      title: 'Manufacturing',
      icon: '🏭',
      points: [
        'Raw material + finished goods movement visibility',
        'Better warehouse operations and dispatch planning',
        'Reduced delays with route and shipment optimization',
      ],
    },
    {
      title: 'FMCG',
      icon: '📦',
      points: [
        'High-volume dispatch control and tracking',
        'Improved distributor/network performance visibility',
        'Lower stockouts with better inventory movement insights',
      ],
    },
  ];

  return (
    <div className="industries-page">
      <div className="industries-hero">
        <h1 className="industries-title">Industries / Use Cases</h1>
        <p className="industries-subtitle">
          How our platform supports different industries with tracking, inventory, and transport planning.
        </p>
      </div>

      <div className="industries-container">
        <div className="industries-grid">
          {industries.map((item) => (
            <div key={item.title} className="industry-card">
              <div className="industry-card-header">
                <div className="industry-icon">{item.icon}</div>
                <h2 className="industry-name">{item.title}</h2>
              </div>

              <ul className="industry-points">
                {item.points.map((p, idx) => (
                  <li key={idx} className="industry-point">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="industries-back">
          <Link className="back-link" to="/">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;