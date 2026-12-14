import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories } from '../../store/shopSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import Contact from '../../components/Contact/Contact';
import styles from './HomePage.module.css';

import heroBg from '../../assets/images/previ.jpg';
import promoImg from '../../assets/images/scidc.png';
import cat1 from '../../assets/images/categories/1categories.png';
import cat2 from '../../assets/images/categories/2categories.png';
import cat3 from '../../assets/images/categories/3categories.png';
import cat4 from '../../assets/images/categories/4categories.png';
import cat5 from '../../assets/images/categories/5categories.jpg';

const categoryImages = [cat1, cat2, cat3, cat4, cat5];

const CATEGORY_TRANSLATIONS = {
  'Annuals': 'Однолетники',
  'Nursery': 'Питомник',
  'Garden Art': 'Садовый декор',
  'Plant Care': 'Уход за растениями',
  'Seasonal': 'Сезонные товары'
};

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, categories, status } = useSelector(s => s.shop);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Состояние для телефона
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (status === 'idle') { dispatch(fetchProducts()); dispatch(fetchCategories()); }
  }, [status, dispatch]);

  const saleProducts = products.filter(p => p.discont_price && p.discont_price < p.price).slice(0, 4);

  const handleDiscountSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handlePhoneChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (['7', '8'].includes(input[0])) {
      input = input.substring(1);
    }
    let formattedValue = '+7';
    if (input.length > 0) {
      formattedValue += ' (' + input.substring(0, 3);
    }
    if (input.length >= 4) {
      formattedValue += ') ' + input.substring(3, 6);
    }
    if (input.length >= 7) {
      formattedValue += '-' + input.substring(6, 8);
    }
    if (input.length >= 9) {
      formattedValue += '-' + input.substring(8, 10);
    }
    
    setPhone(formattedValue);
  };

  if (status === 'loading') return <div className={styles.loader}>Загрузка...</div>;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <img src={heroBg} alt="Garden" className={styles.heroBg} />
        <div className={styles.heroOverlay}></div>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>Удивительные скидки<br />на садовые товары!</h1>
            <p>Создайте свой идеальный сад с нашими лучшими товарами.</p>
            <a href="/products" className={styles.heroBtn}>Перейти к покупкам →</a>
          </div>
        </div>
      </section>

      <div className="container">
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Категории</h2>
            <a href="/categories" className={styles.link}>Все категории →</a>
          </div>
          <div className={styles.catGrid}>
            {categories.map((cat, i) => (
              <a key={cat.id} href={`/products?category=${cat.id}`} className={styles.catCard}>
                <img src={categoryImages[i] || cat1} alt={cat.title} />
                <div className={styles.catOverlay}>
                  <span className={styles.catTitle}>{CATEGORY_TRANSLATIONS[cat.title] || cat.title}</span>
                  <svg className={styles.catIconSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className={styles.promoBanner}>
          <div className={styles.promoImageWrapper}>
            <img src={promoImg} alt="Garden Tools" className={styles.promoImg} />
          </div>
          <div className={styles.promoContent}>
            <h2 className={styles.promoTitle}>Скидка 5% на первый заказ</h2>
            {!isSubmitted ? (
              <form className={styles.promoForm} onSubmit={handleDiscountSubmit}>
                <input type="text" placeholder="Имя" className={styles.promoInput} required />
                <input 
                  type="tel" 
                  placeholder="+7 (___) ___-__-__" 
                  className={styles.promoInput} 
                  value={phone}
                  onChange={handlePhoneChange}
                  maxLength={18} 
                  required 
                />
                
                <input type="email" placeholder="Email" className={styles.promoInput} required />
                <button type="submit" className={styles.promoSubmitBtn}>Получить скидку</button>
              </form>
            ) : (
              <div className={styles.successMessage}>
                <h3>Заявка отправлена</h3>
                <p>Мы свяжемся с вами в ближайшее время!</p>
              </div>
            )}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Распродажа</h2>
            <a href="/discounted" className={styles.link}>Все товары →</a>
          </div>
          <div className={styles.productsGrid}>
            {saleProducts.map((product) => (
              <ProductCard key={product.id} product={product} showButton={false} />
            ))}
          </div>
        </section>
      </div>
      <Contact />
    </div>
  );
};

export default HomePage;