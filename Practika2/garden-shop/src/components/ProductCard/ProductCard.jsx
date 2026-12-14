import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/shopSlice';
import styles from './ProductCard.module.css';

const ProductCard = ({ product, showButton = true }) => {
  const dispatch = useDispatch();
  const cart = useSelector(s => s.shop.cart);
  const isInCart = cart.some(i => i.product.id === product.id);

  const price = Number(product.price) || 0;
  const discontPrice = Number(product.discont_price) || 0;

  const hasDiscount = discontPrice > 0 && discontPrice < price;
  
  let discountPercent = 0;
  if (hasDiscount) {
    discountPercent = Math.round(((price - discontPrice) / price) * 100);
  }

  const handleAdd = (e) => { 
    e.preventDefault(); 
    e.stopPropagation(); 
    dispatch(addToCart(product)); 
  };

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      {hasDiscount && (
        <span className={styles.badge}>-{discountPercent}%</span>
      )}
      
      <div className={styles.imageWrap}>
        <img src={product.image} alt={product.title} />
      </div>
      
      <div className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        
        <div className={styles.priceBlock}>
          <span className={styles.currentPrice}>
            ${hasDiscount ? discontPrice : price}
          </span>
          
          {hasDiscount && (
            <span className={styles.oldPrice}>${price}</span>
          )}
        </div>
        
        {showButton && (
          <button 
            className={`${styles.btn} ${isInCart ? styles.inCart : ''}`} 
            onClick={handleAdd}
          >
            {isInCart ? 'Добавлено' : 'В корзину'}
          </button>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;