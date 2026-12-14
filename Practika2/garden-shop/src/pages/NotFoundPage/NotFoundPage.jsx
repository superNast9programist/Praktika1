import { Link } from 'react-router-dom';
import Contact from '../../components/Contact/Contact';
import styles from './NotFoundPage.module.css';
import cactusImg from '../../assets/images/404_img/404cactys.png';

const NotFoundPage = () => (
  <div className={styles.page}>
    <div className="container">
      <h2 className={styles.topTitle}>Ошибка 404</h2>
      <div className={styles.hero404}>
        <div className={styles.numbers}>
          <span className={styles.four}>4</span>
          <img src={cactusImg} alt="Cactus" className={styles.cactus} />
          <span className={styles.four}>4</span>
        </div>
        <h1 className={styles.mainTitle}>Страница не найдена</h1>
        <p className={styles.subtitle}>Извините, запрашиваемая страница не найдена.<br/>Пожалуйста, вернитесь на главную.</p>
        <Link to="/" className={styles.homeBtn}>На главную</Link>
      </div>
    </div>
    <Contact />
  </div>
);

export default NotFoundPage;