import React from 'react'
import styles from '../styles/ProductCard.module.css'

const ProductCard = ({ product, setCart }) => {

  //this function adds the product to the cart when the button is clikced
  const handleAddToCart = () => {
    setCart((cart) => [...cart, product])
  }

  return (
    <div
      className={`${styles.card} ${!product.inStock ? styles.outOfStock : ''}`}
    >
      <h3>{product.name}</h3>
      <p>Price: {product.price}</p>
      <p>Status: {product.inStock ? 'In Stock' : 'Out of Stock'}</p>

      <button data-testid={'product-' + product.id} onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
