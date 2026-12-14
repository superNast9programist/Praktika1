import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, addToCart } from '../../store/shopSlice';
import Contact from '../../components/Contact/Contact';
import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { products, status } = useSelector(s => s.shop);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => { if (status === 'idle' || !products.length) dispatch(fetchProducts()); }, [status, dispatch]);

  const product = products.find(p => p.id === Number(id));
  const discount = product?.discont_price ? Math.round(((product.price - product.discont_price)/product.price)*100) : 0;

  const handleAdd = () => { for(let i=0;i<qty;i++) dispatch(addToCart(product)); setAdded(true); setTimeout(()=>setAdded(false),2000); };

  if (status === 'loading') return <div className={styles.loader}>Загрузка...</div>;
  if (!product) return <div className={styles.notFound}><h2>Товар не найден</h2><Link to="/products">Назад</Link></div>;

  return (
    <div className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb}>
          <Link to="/">Главная</Link><span>/</span><Link to="/products">Все товары</Link><span>/</span><span>{product.title}</span>
        </nav>
        <div className={styles.content}>
          <div className={styles.imageSection}>
            <div className={styles.mainImage}><img src={product.image} alt={product.title} /></div>
          </div>
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{product.title}</h1>
            <div className={styles.priceBlock}>
              <span className={styles.currentPrice}>${product.discont_price || product.price}</span>
              {product.discont_price && <><span className={styles.oldPrice}>${product.price}</span><span className={styles.badge}>-{discount}%</span></>}
            </div>
            <div className={styles.actions}>
              <div className={styles.qtySelector}>
                <button onClick={()=>setQty(Math.max(1,qty-1))} disabled={qty<=1}>−</button>
                <span>{qty}</span>
                <button onClick={()=>setQty(qty+1)}>+</button>
              </div>
              <button className={`${styles.addBtn} ${added?styles.added:''}`} onClick={handleAdd}>{added?'✓ Добавлено':'Добавить в корзину'}</button>
            </div>
            <div className={styles.description}>
              <h3>Описание</h3>
              <p>{product.descriptionRu}</p>
            </div>
          </div>
        </div>
      </div>
      <Contact />
    </div>
  );
};

export default ProductPage;