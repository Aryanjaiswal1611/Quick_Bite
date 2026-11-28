import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { resolveImageUrl } from '../utils/imageUrl'

export default function FoodCard({ food }) {
  const [isAdding, setIsAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  const isRestaurantOnline = food.restaurantId?.isActive
  const isOffline = !isRestaurantOnline

  const handleAddToCart = async (e) => {
    e.preventDefault()
    if (isOffline || isAdding) return

    setIsAdding(true)
    const success = await addToCart(food._id)
    
    if (success) {
      setAdded(true)
      setTimeout(() => setAdded(false), 1500)
    }
    
    setIsAdding(false)
  }

  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=75'
  }

  return (
    <div className={`food-card-wrapper food-card ${isOffline ? 'offline' : ''}`} data-category={food.category}>
      {isOffline && <div className="offline-overlay">Restaurant Currently Offline</div>}
      
      <div className="food-card-img-wrapper">
        <img
          src={resolveImageUrl(food.image)}
          alt={food.food_name}
          className="food-card-img"
          onError={handleImageError}
        />
        <span className="food-category-tag">{food.category}</span>
      </div>
      
      <div className="food-card-body">
        <p className="food-card-restaurant" style={{ margin: '0 0 6px', color: 'var(--text-muted)', fontSize: '0.82rem', fontWeight: 600 }}>
          <i className="fas fa-store" aria-hidden="true" style={{ marginRight: '6px' }}></i>
          {food.restaurantId?.restaurantName || 'Restaurant'}
          {food.restaurantId?.branchName ? <span> · {food.restaurantId.branchName}</span> : null}
        </p>
        <h3 className="food-card-title">{food.food_name}</h3>
        <div className="food-card-rating" aria-label={food.ratingCount ? `${Number(food.averageRating || 0).toFixed(1)} out of 5 from ${food.ratingCount} ratings` : 'Not rated yet'} style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0 8px', fontSize: '0.82rem' }}>
          <i className="fas fa-star" aria-hidden="true" style={{ color: '#f5a623' }}></i>
          <strong>{food.ratingCount ? Number(food.averageRating || 0).toFixed(1) : 'New'}</strong>
          <span style={{ color: 'var(--text-muted)' }}>({Number(food.ratingCount || 0)} {Number(food.ratingCount || 0) === 1 ? 'rating' : 'ratings'})</span>
        </div>
        <p className="food-card-desc">{food.description || ''}</p>
        <div className="food-card-footer">
          <div className="food-price">₹{parseFloat(food.price).toFixed(2)}</div>
          <button
            className={`add-to-cart-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
            disabled={isOffline || isAdding}
            title={isOffline ? 'Restaurant is offline' : 'Add to Cart'}
          >
            {isOffline ? (
              <i className="fas fa-moon"></i>
            ) : added ? (
              <i className="fas fa-check"></i>
            ) : isAdding ? (
              <i className="fas fa-spinner fa-spin"></i>
            ) : (
              <i className="fas fa-plus"></i>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
