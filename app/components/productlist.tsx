'use client';
import { useEffect, useState } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductList({
  sortBy,
  selectedCategories,
}: {
  sortBy: string;
  selectedCategories: string[];
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [liked, setLiked] = useState<number[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  // filter by selected categories
  const filteredProducts =
    selectedCategories.length > 0
      ? products.filter((p) => selectedCategories.includes(p.category))
      : products;

  // sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    if (sortBy === 'Newest First') return b.id - a.id;
    return 0;
  });

  const toggleLike = (id: number) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
    localStorage.setItem('likedItems', JSON.stringify(liked));
  };

  return (
    <div className="product-list">
      <div className="grid">
        {sortedProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-img-container">
              <img src={product.image} alt={product.title} />
              <button
                className={`heart-btn ${
                  liked.includes(product.id) ? 'liked' : ''
                }`}
                onClick={() => toggleLike(product.id)}
              >
                ♥
              </button>
            </div>
            <h3>{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}

        {sortedProducts.length === 0 && (
          <p className="no-results">No products match selected filters.</p>
        )}
      </div>
    </div>
  );
}
