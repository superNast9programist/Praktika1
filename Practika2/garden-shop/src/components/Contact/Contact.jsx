import styles from './Contact.module.css';

const Contact = () => (
  <section className={styles.contact}>
    <div className="container">
      <h2 className={styles.title}>Контакты</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Телефон</span>
          <p className={styles.value}>+7 (499) 350-66-04</p>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Соцсети</span>
          <div className={styles.socials}>
            <a href="#" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            
            <a href="#" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="WhatsApp">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Адрес</span>
          <p className={styles.value}>Дубининская ул., 96, Москва, Россия, 115093</p>
        </div>
        <div className={styles.card}>
          <span className={styles.label}>Часы работы</span>
          <p className={styles.value}>Круглосуточно</p>
        </div>
      </div>
      <div className={styles.map}>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2247.5!2d37.63!3d55.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQzJzEyLjAiTiAzN8KwMzcnNDguMCJF!5e0!3m2!1sen!2sru!4v1"
          width="100%" height="300" style={{border:0, borderRadius: 'var(--radius-md)'}} allowFullScreen="" loading="lazy"
        />
      </div>
    </div>
  </section>
);

export default Contact;