import React, { useState } from 'react';
import Home from './pages/Home';
import AllBoxes from './pages/AllBoxes';
import ProductDetail from './pages/ProductDetail';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(0);

  const handleViewChange = (view, productIndex = 0) => {
    setCurrentView(view);
    if (productIndex !== undefined) {
      setSelectedProduct(productIndex);
    }
  };

  if (currentView === 'home') {
    return <Home onViewChange={handleViewChange} />;
  } else if (currentView === 'boxes') {
    return <AllBoxes onViewChange={handleViewChange} />;
  } else if (currentView === 'product') {
    return <ProductDetail productIndex={selectedProduct} onViewChange={handleViewChange} />;
  }

  return <div>Page not found</div>;
}

export default App;