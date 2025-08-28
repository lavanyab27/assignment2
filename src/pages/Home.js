import React from 'react';
import Button from '../Button';
import Footer from '../Footer';

// Mock data
const thisMonthBox = {
  title: 'Taste of Japan',
  blurb: "Discover matcha, origami, and ramen in a box centered on Japan's rich culinary heritage.",
  items: ['Matcha Cookies', 'Ramen Kit', 'Seaweed Crunch', 'Green Tea'],
  img: '1.jpeg',
};

const steps = [
  { icon: '📦', title: 'Pick a plan', desc: 'Subscribe monthly or buy one-time.' },
  { icon: '🧑🏻‍🍳', title: 'We curate', desc: 'Top artisans & fair farms.' },
  { icon: '🗺️', title: 'You explore', desc: 'Cook, eat, and learn new cultures.' },
];

const testimonials = [
  { img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop', text: 'I love getting to know a new culture each month!' },
  { img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop', text: 'The Italian box was delicious — the olive oil was premium.' },
  { img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop', text: 'Great curation and fair-trade focus. Highly recommend!' },
];

function Hero({ onViewChange }) {
  return (
    <section className="hero wrap">
      <div>
        <h1>Travel the world<br />without leaving your home</h1>
        <div className="cta-row">
          <Button>Subscribe Now</Button>
          <Button kind="secondary" onClick={() => onViewChange('boxes')}>View Boxes</Button>
          <Button kind="secondary">Buy One‑Time</Button>
        </div>
      </div>
      <div className="hero-card">
        <img src="8.jpeg" alt="Box preview" />
      </div>
    </section>
  );
}

function MonthBox() {
  return (
    <section className="wrap">
      <div className="section-card">
        <h2>This Month's Box</h2>
        <div className="month-grid">
          <div className="month-media">
            <img src={thisMonthBox.img} alt="This month's box" />
          </div>
          <div>
            <h2 style={{ marginTop: 0 }}>{thisMonthBox.title}</h2>
            <p>{thisMonthBox.blurb}</p>
            <div className="month-cta">
              <span className="badge">Includes: {thisMonthBox.items.slice(0, 3).join(', ')}…</span>
            </div>
            <div className="month-cta">
              <Button>View Box</Button>
              <Button kind="secondary">Add to Cart</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="wrap">
      <div className="section-card">
        <h2>How It Works</h2>
        <div className="steps">
          {steps.map((s, idx) => (
            <div className="step" key={idx}>
              <div className="icon" aria-hidden>{s.icon}</div>
              <div>
                <strong>{s.title}</strong>
                <span className="muted">{s.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="wrap">
      <div className="section-card">
        <h2>What Our Travelers Say</h2>
        <div className="testimonials">
          {testimonials.map((t, i) => (
            <div className="quote" key={i}>
              <img src={t.img} alt="happy customer" />
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home({ onViewChange }) {
  return (
    <main>
      <Hero onViewChange={onViewChange} />
      <MonthBox />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </main>
  );
}

export default Home;