import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';
import logoImg from '../../assets/images/icon.png';

const Header = () => {
  const location = useLocation();
  const cartCount = useSelector(state => state.shop.cart.reduce((s, i) => s + i.quantity, 0));

  const isActive = (path) => location.pathname === path ? styles.active : '';

  return (
    <header className={styles.header}>
      <div className={`${styles.container} container`}>
        <Link to="/" className={styles.logo}>
          <img src={logoImg} alt="GardenShop Logo" className={styles.logoImg} />
          <span className={styles.logoText}>GardenShop</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link to="/" className={isActive('/')}>Главная</Link>
          <Link to="/categories" className={isActive('/categories')}>Категории</Link>
          <Link to="/products" className={isActive('/products')}>Все товары</Link>
          <Link to="/discounted" className={isActive('/discounted')}>Распродажа</Link>
        </nav>
        
        <Link to="/cart" className={styles.cart}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </Link>
      </div>
    </header>
  );
};

export default Header;