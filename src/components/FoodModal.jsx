import { FaTimes } from 'react-icons/fa';

function FoodModal({ food, onClose }) {
  if (!food) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <FaTimes />
        </button>

        <div className="modal-body">
          <img
            src={food.image}
            alt={`${food.name} — ${food.category} from ${food.origin}`}
          />

          <div className="modal-info">
            <h2>{food.name}</h2>
            <p className="food-modal-meta">
              {food.origin} • {food.category}
            </p>

            <h3>Description</h3>
            <p>{food.description}</p>

            {food.ingredients && (
              <>
                <h3>Ingredients</h3>
                <ul className="ingredients-list">
                  {food.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {food.bestPairedWith && (
              <div className="best-paired">
              <p><strong>Best Paired With:</strong> {food.bestPairedWith}</p>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodModal;