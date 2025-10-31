'use client';
import { useEffect, useState } from 'react';

export default function Filters({ onFilterChange }: any) {
  const [categories, setCategories] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products/categories');
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    };
    fetchCategories();
  }, []);

  // prevent background scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggleCategory = (category: string) => {
    let updated: string[];
    if (selected.includes(category)) updated = selected.filter((c) => c !== category);
    else updated = [...selected, category];
    setSelected(updated);
    onFilterChange(updated);
  };

  const clearAll = () => {
    setSelected([]);
    onFilterChange([]);
  };

  return (
    <>
      {/* small inline toggle button visible near top of filters column / page */}
      <div className="filter-toggle-wrapper">
        <button className="filter-toggle" onClick={() => setOpen(true)}>
          ☰ Filters
        </button>
      </div>

      {/* backdrop */}
      {open && <div className="filter-backdrop" onClick={() => setOpen(false)} />}

      {/* sidebar panel */}
      <aside className={`sidebar-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="sidebar-header">
          <h3>Filters</h3>
          <div className="sidebar-actions">
            <button className="clear-btn" onClick={clearAll}>Clear</button>
            <button className="close-btn" onClick={() => setOpen(false)}>✖</button>
          </div>
        </div>

        <div className="filter-content">
          <h4 className="filter-subtitle">Category</h4>
          <div className="filter-list">
            {categories.length === 0 && <p className="muted">No categories</p>}
            {categories.map((category) => (
              <label key={category} className="filter-item">
                <input
                  type="checkbox"
                  checked={selected.includes(category)}
                  onChange={() => toggleCategory(category)}
                />
                <span className="filter-label">{category}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
