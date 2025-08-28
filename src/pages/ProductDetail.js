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

function ProductDetail({ productIndex, onViewChange }) {
  const product = allBoxes[productIndex];
  
  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <main>
      <section className="wrap" style={{ paddingTop: '40px' }}>
        <div className="section-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <Button kind="secondary" onClick={() => onViewChange('boxes')}>← Back to All Boxes</Button>
            <Button kind="secondary" onClick={() => onViewChange('home')}>Home</Button>
          </div>

          <div className="month-grid" style={{ gap: '40px' }}>
            <div className="month-media">
              <img src={product.img} alt={product.title} style={{ borderRadius: '20px' }} />
            </div>
            <div>
              <h1 style={{ marginTop: 0, marginBottom: '16px' }}>{product.title}</h1>
              <div className="price" style={{ fontSize: '28px', margin: '0 0 20px' }}>{product.price}</div>
              <p style={{ fontSize: '18px', lineHeight: '1.7', marginBottom: '24px' }}>{product.blurb}</p>

              <h3>What's Included:</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '24px' }}>
                {product.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', background: 'var(--white)', borderRadius: '12px' }}>
                    <span style={{ fontSize: '16px' }}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <h3>Product Details:</h3>
              <div style={{ background: 'var(--white)', padding: '20px', borderRadius: '16px', marginBottom: '24px' }}>
                <p><strong>Origin:</strong> Sourced directly from local artisans and fair-trade farms</p>
                <p><strong>Serving Size:</strong> 2-4 people</p>
                <p><strong>Shelf Life:</strong> 6-12 months (varies by item)</p>
                <p><strong>Dietary Info:</strong> Contains detailed allergen information and dietary guidelines</p>
                <p><strong>Cultural Guide:</strong> Includes history, traditions, and cooking techniques</p>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Button>Add to Cart - {product.price}</Button>
                <Button kind="secondary">Add to Wishlist</Button>
                <Button kind="secondary">Subscribe Monthly</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default ProductDetail;