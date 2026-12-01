import foods from '../data/foods';
import FoodCard from '../components/FoodCard';

function Favorites({ favorites, onToggleFavorite, onSelectFood }) {
  const favoriteFoods = foods.filter((food) =>
    favorites.includes(food.id)
  );

  return (
    <section className="food-section">
      <header className="section-heading">
        <div>
          <h2>My Favorites</h2>
          <p>Your personally selected dishes.</p>
        </div>
      </header>

      {favoriteFoods.length > 0 ? (
        <div className="food-grid">
          {favoriteFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onSelectFood={onSelectFood}
            />
          ))}
        </div>
      ) : (
        <div className="empty-favorites">
          <h3>No favorite food yet.</h3>
          <p>Click the heart icon on a dish to save it here.</p>
        </div>
      )}
    </section>
  );
}

export default Favorites;