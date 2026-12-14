import { useState } from 'react';
import styles from './FiltersBar.module.css';

const FiltersBar = ({ onFilterChange }) => {
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [discountedOnly, setDiscountedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const handleChange = () => {
    if (onFilterChange) {
      onFilterChange({ priceFrom, priceTo, discountedOnly, sortBy });
    }
  };

  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <span className={styles.label}>Price</span>
        <input 
          type="number" 
          placeholder="from" 
          className={styles.input}
          value={priceFrom}
          onChange={(e) => { setPriceFrom(e.target.value); handleChange(); }}
        />
        <input 
          type="number" 
          placeholder="to" 
          className={styles.input}
          value={priceTo}
          onChange={(e) => { setPriceTo(e.target.value); handleChange(); }}
        />
      </div>

      <label className={styles.checkboxLabel}>
        <input 
          type="checkbox" 
          checked={discountedOnly}
          onChange={(e) => { setDiscountedOnly(e.target.checked); handleChange(); }}
          className={styles.checkbox}
        />
        <span className={styles.checkmark}></span>
        Discounted items
      </label>
      <div className={styles.filterGroup}>
        <span className={styles.label}>Sorted</span>
        <select 
          className={styles.select}
          value={sortBy}
          onChange={(e) => { setSortBy(e.target.value); handleChange(); }}
        >
          <option value="default">by default</option>
          <option value="newest">newest</option>
          <option value="price-high">price: high-low</option>
          <option value="price-low">price: low-high</option>
        </select>
      </div>
    </div>
  );
};

export default FiltersBar;