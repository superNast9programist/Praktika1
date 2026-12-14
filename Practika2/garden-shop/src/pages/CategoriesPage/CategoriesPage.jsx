import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchCategories } from '../../store/shopSlice';
import Contact from '../../components/Contact/Contact';
import styles from './CategoriesPage.module.css';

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

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const { categories } = useSelector(s => s.shop);

  useEffect(() => { if (!categories || categories.length === 0) dispatch(fetchCategories()); }, [dispatch, categories]);

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Категории</h1>
        {categories && categories.length > 0 ? (
          <div className={styles.grid}>
            {categories.map((cat, i) => (
              <Link key={cat.id} to={`/products?category=${cat.id}`} className={styles.card}>
                <img src={categoryImages[i] || cat1} alt={cat.title} />
                <div className={styles.overlay}>
                  <span className={styles.name}>{CATEGORY_TRANSLATIONS[cat.title] || cat.title}</span>
                  <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </svg>

                </div>
              </Link>
            ))}
          </div>
        ) : <p style={{textAlign:'center',padding:'50px'}}>Загрузка...</p>}
      </div>
      <Contact />
    </div>
  );
};

export default CategoriesPage;