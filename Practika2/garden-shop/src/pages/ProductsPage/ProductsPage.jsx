import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../../store/shopSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import Contact from '../../components/Contact/Contact';
import styles from './ProductsPage.module.css';
const CATEGORY_TRANSLATIONS = {
  'Annuals': 'Однолетники',
  'Nursery': 'Питомник',
  'Garden Art': 'Садовый декор',
  'Plant Care': 'Уход за растениями',
  'Seasonal': 'Сезонные товары'
};

const ProductsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  
  const { products, categories, status } = useSelector(s => s.shop);
  
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [sortOpen, setSortOpen] = useState(false);

  useEffect(() => {
    if (status === 'idle') { 
      dispatch(fetchProducts()); 
      dispatch(fetchCategories()); 
    }
  }, [dispatch, status]);

  const categoryFiltered = useMemo(() => {
    if (!products) return [];
    if (!categoryId) return products;
    return products.filter(p => p.categoryId === Number(categoryId));
  }, [products, categoryId]);

  const filteredProducts = useMemo(() => {
    return categoryFiltered.filter(p => {
      const price = p.discont_price || p.price;
      if (priceFrom && price < Number(priceFrom)) return false;
      if (priceTo && price > Number(priceTo)) return false;
      if (discountedOnly && (!p.discont_price || p.discont_price >= p.price)) return false;
      return true;
    });
  }, [categoryFiltered, priceFrom, priceTo, discountedOnly]);

  const sortedProducts = useMemo(() => {
    const arr = [...filteredProducts];
    switch (sortBy) {
      case 'newest': return arr.sort((a,b) => b.id - a.id);
      case 'price-high': return arr.sort((a,b) => (b.discont_price||b.price) - (a.discont_price||a.price));
      case 'price-low': return arr.sort((a,b) => (a.discont_price||a.price) - (b.discont_price||b.price));
      default: return arr;
    }
  }, [filteredProducts, sortBy]);


  const catObj = categories?.find(c => c.id === Number(categoryId));
  const pageTitle = catObj 
    ? (CATEGORY_TRANSLATIONS[catObj.title] || catObj.title) 
    : 'Все товары';

  useEffect(() => {
    const close = () => setSortOpen(false);
    if (sortOpen) document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [sortOpen]);

  if (status === 'loading' && !products?.length) return <div className={styles.loader}>Загрузка...</div>;

  const sortLabels = { 
    default: 'по умолчанию', 
    newest: 'новинки', 
    'price-high': 'сначала дорогие', 
    'price-low': 'сначала дешевые' 
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.pageHeader}>
          {categoryId && (
            <button className={styles.backBtn} onClick={() => navigate(-1)}>←</button>
          )}
          <h1 className={styles.title}>{pageTitle}</h1>
        </div>
        
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <span className={styles.label}>Цена</span>
            <input type="number" placeholder="от" className={styles.input} value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} />
            <input type="number" placeholder="до" className={styles.input} value={priceTo} onChange={(e) => setPriceTo(e.target.value)} />
          </div>
          
          <label className={styles.checkboxLabel}>
            <input type="checkbox" className={styles.checkbox} checked={discountedOnly} onChange={(e) => setDiscountedOnly(e.target.checked)} />
            <span className={styles.checkmark}></span>
            Только со скидкой
          </label>
          
          <div className={styles.sortWrapper} onClick={e => e.stopPropagation()}>
            <span className={styles.label}>Сортировка</span>
            <div className={`${styles.sortDropdown} ${sortOpen ? styles.open : ''}`} onClick={() => setSortOpen(!sortOpen)}>
              <span>{sortLabels[sortBy]}</span>
              <svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg>
            </div>
            {sortOpen && (
              <div className={styles.sortMenu}>
                {Object.entries(sortLabels).map(([k,v]) => (
                  <div key={k} className={`${styles.sortOption} ${sortBy===k?styles.active:''}`} onClick={() => { setSortBy(k); setSortOpen(false); }}>{v}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className={styles.grid}>
          {sortedProducts.length > 0 ? sortedProducts.map(p => <ProductCard key={p.id} product={p} />)
            : <p style={{gridColumn:'1/-1',textAlign:'center',padding:'50px'}}>В этой категории пока нет товаров.</p>}
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ProductsPage;