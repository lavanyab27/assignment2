import React from 'react';
import Button from '../Button';
import Footer from '../Footer';

const allBoxes = [
  {
    title: 'Taste of Japan',
    blurb: "Discover matcha, origami, and ramen in a box centered on Japan's rich culinary heritage.",
    items: ['Matcha Cookies', 'Ramen Kit', 'Seaweed Crunch', 'Green Tea', 'Chopsticks', 'Recipe Cards'],
    img: '2.jpeg',
    price: '₹2999'
  },
  {
    title: 'Italian Classics',
    blurb: "Experience authentic Italian flavors with premium olive oil, pasta, and traditional seasonings.",
    items: ['Extra Virgin Olive Oil', 'Artisan Pasta', 'San Marzano Tomatoes', 'Parmigiano Reggiano', 'Basil', 'Recipe Guide'],
    img: '3.jpeg',
    price: '₹3299'
  },
  {
    title: 'Mexican Fiesta',
    blurb: "Spice up your kitchen with authentic Mexican ingredients and traditional cooking methods.",
    items: ['Corn Tortillas', 'Chili Peppers', 'Mole Sauce', 'Lime Salt', 'Vanilla Extract', 'Cooking Guide'],
    img: '4.jpeg',
    price: '₹2799'
  },
  {
    title: 'French Bistro',
    blurb: "Bring the elegance of French cuisine to your table with curated gourmet ingredients.",
    items: ['French Herbs', 'Artisan Cheese', 'Wine Vinegar', 'Baguette Mix', 'Mustard', 'Recipe Collection'],
    img: '5.jpeg',
    price: '₹3499'
  },
  {
    title: 'Thai Treasures',
    blurb: "Explore the vibrant flavors of Thailand with authentic spices and cooking essentials.",
    items: ['Coconut Milk', 'Thai Curry Paste', 'Fish Sauce', 'Lemongrass', 'Rice Paper', 'Cooking Instructions'],
    img: '6.jpeg',
    price: '₹2899'
  },
  {
    title: 'Indian Spice Route',
    blurb: "Journey through India's diverse culinary landscape with premium spices and traditional recipes.",
    items: ['Garam Masala', 'Turmeric', 'Cardamom', 'Basmati Rice', 'Naan Mix', 'Spice Guide'],
    img: '7.jpeg',
    price: '₹2699'
  }
];

function AllBoxes({ onViewChange }) {
  return (
    <main>
      <section className="wrap" style={{ paddingTop: '40px' }}>
        <div className="section-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1 style={{ margin: 0 }}>All Available Boxes</h1>
            <Button kind="secondary" onClick={() => onViewChange('home')}>← Back to Home</Button>
          </div>
          <p style={{ marginBottom: '24px' }}>Explore our complete collection of cultural food experiences from around the world.</p>

          <div className="boxes-grid">
            {allBoxes.map((box, idx) => (
              <div className="box-card" key={idx}>
                <img src={box.img} alt={box.title} />
                <div className="box-card-content">
                  <h3>{box.title}</h3>
                  <p>{box.blurb}</p>
                  <div className="items-list">
                    {box.items.slice(0, 4).map((item, i) => (
                      <span className="item-tag" key={i}>{item}</span>
                    ))}
                    {box.items.length > 4 && <span className="item-tag">+{box.items.length - 4} more</span>}
                  </div>
                  <div className="price">{box.price}</div>
                  <div className="box-actions">
                    <Button onClick={() => onViewChange('product', idx)}>View Details</Button>
                    <Button kind="secondary">Add to Cart</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default AllBoxes;