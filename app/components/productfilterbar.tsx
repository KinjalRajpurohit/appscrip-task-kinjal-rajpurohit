'use client';

import { useState, useEffect } from 'react';

export default function ProductFilterBar({ onSortChange }: any) {
  const [count, setCount] = useState(0);
  const [sortBy, setSortBy] = useState('Recommended');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setCount(data.length));
  }, []);

  const handleSortChange = (value: any) => {
    setSortBy(value);
    onSortChange(value);
  };

  return (
    <div className="product-top-bar">
      <div className="left">Showing {count} Products</div>
      <div className="right">
        <select value={sortBy} onChange={(e) => handleSortChange(e.target.value)}>
          <option>Recommended</option>
          <option>Newest First</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
