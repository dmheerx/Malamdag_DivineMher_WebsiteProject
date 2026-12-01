import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import foods from '../data/foods';
import FoodCard from '../components/FoodCard';

function matchesQuery(food, query, category) {
  const matchesSearch = food.name.toLowerCase().includes(query.toLowerCase());
  const matchesCategory = category === 'All' || food.category === category;
  return matchesSearch && matchesCategory;
}

// var vs let vs const demonstration:
// - const: categorySet is never reassigned
// - var:   i is function-scoped, so it survives after the loop
//          (let would be block-scoped and throw outside the loop)
// - let:   would work here too, but var makes the function-scope
//          behavior visible when logging i after the loop
//
// Computed ONCE at module load — not on every render.
// Previously this ran on every keystroke in the search box,
// because the component re-renders whenever `search` changes.
const categorySet = new Set();
for (var i = 0; i < foods.length; i++) {
  categorySet.add(foods[i].category);
}
const ALL_CATEGORIES = ['All', ...categorySet];

function Home({ favorites, onToggleFavorite, onSelectFood }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFoods = foods.filter((food) =>
    matchesQuery(food, search, selectedCategory)
  );

  return (
    <section className="food-section" id="food">
      <header className="section-heading">
        <div>
          <h2>Popular Food of Leyte</h2>
          <p>Explore local flavors worth tasting.</p>
        </div>
      </header>

      <div className="food-controls">
        <div className="search-input">
          <FaSearch />
          <input
            type="text"
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {ALL_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="food-grid">
        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              isFavorite={favorites.includes(food.id)}
              onToggleFavorite={onToggleFavorite}
              onSelectFood={onSelectFood}
            />
          ))
        ) : (
          <p className="no-results">Wala tayong ganyan dito!</p>
        )}
      </div>
    </section>
  );
}

export default Home;