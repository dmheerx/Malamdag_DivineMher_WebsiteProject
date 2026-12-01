import { FaHeart } from 'react-icons/fa';

function FoodCard({ food, isFavorite, onToggleFavorite, onSelectFood }) {
  return (
    <article className="food-card">
      <div className="food-poster">
        <button
          className="food-image-button"
          onClick={() => onSelectFood(food)}
          aria-label={`View details for ${food.name}`}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', width: '100%', height: '100%' }}
        >
          <img
            src={food.image}
            alt={`${food.name} — ${food.category} from ${food.origin}`}
            loading="lazy"
          />
        </button>

        <button
          className={`favorite-icon ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(food.id)}
          aria-label={`Toggle favorite for ${food.name}`}
        >
          <FaHeart />
        </button>
      </div>

      <div className="food-info">
        <h3>{food.name}</h3>
        <p>{food.origin} • {food.category}</p>
      </div>
    </article>
  );
}

export default FoodCard;