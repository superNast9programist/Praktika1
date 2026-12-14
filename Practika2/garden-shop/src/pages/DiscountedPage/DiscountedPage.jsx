import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/shopSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import Contact from '../../components/Contact/Contact';
import styles from './DiscountedPage.module.css';

const DiscountedPage = () => {
  const dispatch = useDispatch();
  const { products, status } = useSelector(s => s.shop);
  const [sortBy, setSortBy] = useState('default');
  const [sortOpen, setSortOpen] = useState(false);

  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [status, dispatch]);

  const discounted = useMemo(() => products.filter(p => p.discont_price && p.discont_price < p.price), [products]);

  const sorted = useMemo(() => {
    const arr = [...discounted];
    switch (sortBy) {
      case 'price-high': return arr.sort((a,b) => (b.discont_price||b.price) - (a.discont_price||a.price));
      case 'price-low': return arr.sort((a,b) => (a.discont_price||a.price) - (b.discont_price||b.price));
      default: return arr;
    }
  }, [discounted, sortBy]);

  useEffect(() => { const c = () => setSortOpen(false); if(sortOpen) document.addEventListener('click',c); return ()=>document.removeEventListener('click',c); }, [sortOpen]);

  if (status === 'loading') return <div className={styles.loader}>Загрузка...</div>;

  const sortLabels = { default:'по умолчанию', 'price-high':'сначала дорогие', 'price-low':'сначала дешевые' };

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Товары со скидкой</h1>
        <div className={styles.filters}>
          <div className={styles.filterGroup}><span className={styles.label}>Цена</span><input type="number" placeholder="от" className={styles.input}/><input type="number" placeholder="до" className={styles.input}/></div>
          <div className={styles.sortWrapper} onClick={e=>e.stopPropagation()}>
            <span className={styles.label}>Сортировка</span>
            <div className={`${styles.sortDropdown} ${sortOpen?styles.open:''}`} onClick={()=>setSortOpen(!sortOpen)}>
              <span>{sortLabels[sortBy]}</span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg>
            </div>
            {sortOpen && <div className={styles.sortMenu}>{Object.entries(sortLabels).map(([k,v])=><div key={k} className={`${styles.sortOption} ${sortBy===k?styles.active:''}`} onClick={()=>{setSortBy(k);setSortOpen(false)}}>{v}</div>)}</div>}
          </div>
        </div>
        <div className={styles.grid}>
          {sorted.length > 0 ? sorted.map(p => <ProductCard key={p.id} product={p} />)
            : <p style={{gridColumn:'1/-1',textAlign:'center',padding:'50px'}}>Нет товаров со скидкой.</p>}
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default DiscountedPage;