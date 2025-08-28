import React from 'react';

const Button = ({ kind = 'primary', children, onClick, style }) => (
  <button 
    className={`btn ${kind === 'primary' ? 'primary' : 'secondary'}`} 
    onClick={onClick}
    style={style}
  >
    {children}
  </button>
);

export default Button;