import React from 'react';

function Footer() {
  return (
    <footer className="wrap">
      <p>© {new Date().getFullYear()} Culture in a Box • Built with React</p>
    </footer>
  );
}

export default Footer;