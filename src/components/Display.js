import React from 'react';
import './Display.css';

function Display({ value }) {
  return (
    <div className="calc-display">
      {value || "0"}
    </div>
  );
}

export default Display;
