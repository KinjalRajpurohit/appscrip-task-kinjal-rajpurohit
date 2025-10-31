'use client';
import { useState } from 'react';
import Header from './components/header';
import Hero from './components/hero';
import Filters from './components/filters';
import ProductFilterBar from './components/productfilterbar';
import ProductList from './components/productlist';
import Footer from './components/footer';
import './globals.css';

export default function Page() {
  const [sortBy, setSortBy] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  return (
    <>
      <Header />
      <Hero />

      <main className="main-content">
        <ProductFilterBar onSortChange={setSortBy} />
        <div className="plp-container">
          <Filters onFilterChange={setSelectedCategories} />
          <ProductList
            sortBy={sortBy}
            selectedCategories={selectedCategories}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
