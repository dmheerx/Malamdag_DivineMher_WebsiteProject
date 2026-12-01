import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import About from './pages/About';
import FoodModal from './components/FoodModal';

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('lasa-leyte-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [isLightMode, setIsLightMode] = useState(() => {
    const saved = localStorage.getItem('lasa-leyte-theme');
    return saved === 'light';
  });

  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    localStorage.setItem('lasa-leyte-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('lasa-leyte-theme', isLightMode ? 'light' : 'dark');
    document.body.classList.toggle('light-mode', isLightMode);
  }, [isLightMode]);

  // React declarative update — no manual DOM manipulation.
  // In plain JS this would need:
  //   document.querySelector(...).classList.toggle('active')
  //   + manual re-render of the favorites list
  // React handles that for us via state + re-render.
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    );
  };

  const toggleTheme = () => setIsLightMode((prev) => !prev);

  return (
    <>
      <Navbar isLightMode={isLightMode} toggleTheme={toggleTheme} />

      <main>
        <section id="home">
          <Hero />
          <Home
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectFood={setSelectedFood}
          />
        </section>

        <section id="favorites">
          <Favorites
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectFood={setSelectedFood}
          />
        </section>

        <section id="about">
          <About />
        </section>
      </main>

      <Footer />

      {selectedFood && (
        <FoodModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </>
  );
}

export default App;