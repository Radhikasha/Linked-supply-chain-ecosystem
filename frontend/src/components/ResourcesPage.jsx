import React from 'react';
import './ResourcesPage.css';
import { Link } from 'react-router-dom';

const ResourcesPage = () => {
  const blogs = [
    {
      title: 'What is a linked supply chain ecosystem?',
      description:
        'A linked supply chain ecosystem connects warehouses, transporters, hubs, and customers on one platform so every stakeholder sees the same live status.',
      points: [
        'One source of truth for orders, inventory, and shipments',
        'Fewer calls, fewer manual updates, faster decisions',
        'Better service levels through real-time visibility',
      ],
    },
    {
      title: 'How digital supply chain helps businesses',
      description:
        'Digitization reduces manual work and improves speed by tracking operations in real time and automating workflows.',
      points: [
        'Track shipments, delays, and exceptions instantly',
        'Forecast demand and optimize stock movement',
        'Improve customer experience with accurate ETAs',
      ],
    },
    {
      title: 'Common logistics problems & solutions',
      description:
        'Most logistics issues come from low visibility, unplanned routes, and mismatched inventory. The fix is visibility + automation + analytics.',
      points: [
        'Late deliveries: proactive exception alerts + route optimization',
        'High fuel cost: smart routing + load planning',
        'Inventory errors: barcode/scan processes + cycle counts',
      ],
    },
  ];

  const caseStudies = [
    {
      title: 'Improved delivery time using Lynkit (sample case)',
      description:
        'A mid-size distributor used real-time tracking + exception alerts to reduce delivery delays and improve on-time performance.',
      results: ['On-time delivery improved from ~82% to ~94%', 'Average delay reduced by ~35%', 'Fewer customer escalations due to better ETAs'],
    },
    {
      title: 'Reduced inventory errors (sample case)',
      description:
        'Warehouse operations were standardized with scanning and structured putaway/picking to reduce mismatch between system stock and physical stock.',
      results: ['Inventory accuracy improved from ~90% to ~98%', 'Picking errors reduced significantly', 'Faster audits with cycle counting'],
    },
    {
      title: 'Before vs After (what changes)',
      description:
        'Before: manual calls, no visibility, delays discovered late. After: live tracking, alerts, analytics, and controlled workflows.',
      results: ['Real-time visibility across teams', 'Faster decisions using dashboards', 'Lower operational effort'],
    },
  ];

  const guides = [
    {
      title: 'Supply Chain Digital Transformation Guide',
      description:
        'Step-by-step approach to digitize planning, warehousing, and transport with measurable KPIs.',
      points: ['Visibility foundation', 'Workflow automation', 'Analytics & continuous improvement'],
    },
    {
      title: 'Warehouse Optimization Guide',
      description:
        'Practical methods to reduce picking time, increase accuracy, and improve throughput.',
      points: ['Slotting & layout', 'Scanning processes', 'Cycle counting & audits'],
    },
    {
      title: 'Logistics Automation Basics',
      description:
        'Core concepts of route planning, proof of delivery, and exception handling for scalable logistics.',
      points: ['Route planning', 'POD capture', 'Exception alerts'],
    },
  ];

  const videos = [
    {
      title: 'Product Demo Videos',
      description: 'Walkthroughs of tracking, inventory workflows, dashboards, and alerts.',
    },
    {
      title: 'Short Explainer Animations',
      description: 'Quick 60–90 second explainers for non-technical teams.',
    },
    {
      title: 'How the platform works',
      description: 'Overview of how data flows from order → warehouse → transport → delivery → analytics.',
    },
  ];

  const faqs = [
    {
      q: 'Is Lynkit suitable for small businesses?',
      a: 'Yes. You can start with only the modules you need (like shipment tracking) and scale later to inventory and transport planning as your volume grows.',
    },
    {
      q: 'Can it integrate with existing systems?',
      a: 'Yes. Lynkit can integrate using APIs and standard data formats. Typical integrations include ERP, e-commerce platforms, WMS/TMS, and courier/3PL partners.',
    },
    {
      q: 'Is data secure?',
      a: 'Yes. Security best practices include role-based access, audit logs, encrypted communication (HTTPS), and secure data storage. Implementation can be aligned to your IT/security policies.',
    },
  ];

  return (
    <div className="resources-page">
      <div className="resources-hero">
        <h1 className="resources-title">Resources</h1>
        <p className="resources-subtitle">
          Learn, explore and build trust with educational content, real-world results, and product explainers.
        </p>
      </div>

      <div className="resources-container">
        <div className="resources-grid">
          <div className="resource-card">
            <div className="resource-card-header">
              <div className="resource-icon">📝</div>
              <h2 className="resource-name">Blogs / Articles</h2>
            </div>
            <div className="resource-entries">
              {blogs.map((b) => (
                <div key={b.title} className="resource-entry">
                  <div className="resource-entry-title">{b.title}</div>
                  <div className="resource-entry-desc">{b.description}</div>
                  <ul className="resource-entry-list">
                    {b.points.map((p, idx) => (
                      <li key={idx} className="resource-entry-li">{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resource-card">
            <div className="resource-card-header">
              <div className="resource-icon">📈</div>
              <h2 className="resource-name">Case Studies</h2>
            </div>
            <div className="resource-entries">
              {caseStudies.map((c) => (
                <div key={c.title} className="resource-entry">
                  <div className="resource-entry-title">{c.title}</div>
                  <div className="resource-entry-desc">{c.description}</div>
                  <div className="resource-entry-subtitle">Results</div>
                  <ul className="resource-entry-list">
                    {c.results.map((r, idx) => (
                      <li key={idx} className="resource-entry-li">{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resource-card">
            <div className="resource-card-header">
              <div className="resource-icon">📄</div>
              <h2 className="resource-name">Whitepapers / Guides</h2>
            </div>
            <div className="resource-entries">
              {guides.map((g) => (
                <div key={g.title} className="resource-entry">
                  <div className="resource-entry-title">{g.title}</div>
                  <div className="resource-entry-desc">{g.description}</div>
                  <ul className="resource-entry-list">
                    {g.points.map((p, idx) => (
                      <li key={idx} className="resource-entry-li">{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="resource-card">
            <div className="resource-card-header">
              <div className="resource-icon">🎥</div>
              <h2 className="resource-name">Videos / Demos</h2>
            </div>
            <div className="resource-entries">
              {videos.map((v) => (
                <div key={v.title} className="resource-entry">
                  <div className="resource-entry-title">{v.title}</div>
                  <div className="resource-entry-desc">{v.description}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="resource-card">
            <div className="resource-card-header">
              <div className="resource-icon">❓</div>
              <h2 className="resource-name">FAQs</h2>
            </div>
            <div className="resource-entries">
              {faqs.map((f) => (
                <details key={f.q} className="faq-item">
                  <summary className="faq-q">{f.q}</summary>
                  <div className="faq-a">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="resources-back">
          <Link className="back-link" to="/">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
