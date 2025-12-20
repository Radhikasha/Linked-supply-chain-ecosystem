import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const location = useLocation();
  const userName = location.state?.userName || 'User';
  // Sample data
  const stats = [
    { title: 'Active Trips', value: '24', change: '+5%', trend: 'up' },
    { title: 'Vehicles Running', value: '18', change: '+12%', trend: 'up' },
    { title: 'On-time Delivery', value: '92%', change: '+3%', trend: 'up' },
    { title: 'Total Shipments', value: '1,248', change: '+8%', trend: 'up' },
  ];

  const recentTrips = [
    { id: 1, from: 'Mumbai', to: 'Delhi', status: 'In Transit', progress: 65 },
    { id: 2, from: 'Bangalore', to: 'Chennai', status: 'In Transit', progress: 30 },
    { id: 3, from: 'Pune', to: 'Hyderabad', status: 'Scheduled', progress: 0 },
    { id: 4, from: 'Kolkata', to: 'Mumbai', status: 'Delivered', progress: 100 },
  ];

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <span>Welcome, {userName}</span>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3>{stat.title}</h3>
            <div className="stat-value">
              {stat.value}
              <span className={`trend ${stat.trend}`}>
                {stat.change} {stat.trend === 'up' ? '↑' : '↓'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        {/* Map View */}
        <div className="map-container">
          <h2>Live Tracking</h2>
          <div className="map-placeholder">
            <p>Map View - Interactive Map Integration</p>
            <div className="mock-map">
              <div className="map-marker" style={{ top: '40%', left: '30%' }}>🚚</div>
              <div className="map-marker" style={{ top: '60%', left: '50%' }}>🚛</div>
              <div className="map-marker" style={{ top: '30%', left: '70%' }}>🚚</div>
            </div>
          </div>
        </div>

        {/* Recent Trips */}
        <div className="recent-trips">
          <h2>Active Trips</h2>
          <div className="trip-list">
            {recentTrips.map((trip) => (
              <div key={trip.id} className="trip-card">
                <div className="trip-route">
                  <span className="from">{trip.from}</span>
                  <span className="arrow">→</span>
                  <span className="to">{trip.to}</span>
                </div>
                <div className="trip-status">
                  <span className={`status ${trip.status.toLowerCase().replace(' ', '-')}`}>
                    {trip.status}
                  </span>
                  {trip.progress > 0 && (
                    <div className="progress-bar">
                      <div 
                        className="progress" 
                        style={{ width: `${trip.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="analytics-section">
        <h2>Analytics Overview</h2>
        <div className="analytics-grid">
          <div className="analytics-card">
            <h3>Weekly Shipments</h3>
            <div className="chart-placeholder">
              <div className="bar" style={{ height: '30%' }}></div>
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '45%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
              <div className="bar" style={{ height: '65%' }}></div>
              <div className="bar" style={{ height: '90%' }}></div>
              <div className="bar" style={{ height: '50%' }}></div>
            </div>
          </div>
          <div className="analytics-card">
            <h3>Vehicle Utilization</h3>
            <div className="donut-chart">
              <div className="slice" style={{ '--value': 0.7 }}></div>
              <div className="slice" style={{ '--value': 0.3 }}></div>
              <div className="chart-center">
                <span>70%</span>
                <small>Utilized</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
