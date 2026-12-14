import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart, submitOrder } from '../../store/shopSlice';
import Contact from '../../components/Contact/Contact';
import styles from './CartPage.module.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const { cart = [], orderStatus = 'idle' } = useSelector(s => s.shop || {});
  const [success, setSuccess] = useState(false);

  const [phone, setPhone] = useState('');
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + ((i.product?.discont_price || i.product?.price || 0) * i.quantity), 0);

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

  const onSubmit = async (data) => {
    await dispatch(submitOrder({ 
      ...data, 
      phone: phone, 
      items: cart.map(i => ({ productId: i.product.id, quantity: i.quantity, price: i.product.discont_price || i.product.price })), 
      total: totalPrice 
    }));
    setSuccess(true); 
    reset();
    setPhone(''); 
  };

  if (!cart.length && !success) return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Корзина</h1>
        <p className={styles.emptyText}>Похоже, ваша корзина пуста.</p>
        <Link to="/products"><button className={styles.continueBtn}>Продолжить покупки</button></Link>
      </div>
      <Contact />
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={`${styles.wrapper} ${success ? styles.blurred : ''}`}>
        <div className="container">
          <div className={styles.header}>
            <h1 className={styles.title}>Корзина</h1>
            <Link to="/products" className={styles.backLink}>Вернуться в магазин</Link>
          </div>
          <div className={styles.layout}>
            <div className={styles.itemsList}>
              {cart.map(item => (
                <div key={item.product?.id} className={styles.cartItem}>
                  <div className={styles.itemImage}><img src={item.product?.image || ''} alt={item.product?.title} /></div>
                  <div className={styles.itemInfo}>
                    <h3>{item.product?.title}</h3>
                    <div className={styles.qtyControls}>
                      <button onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))} disabled={item.quantity <= 1}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))}>+</button>
                    </div>
                  </div>
                  <div className={styles.itemPrice}><span className={styles.current}>${((item.product?.discont_price || item.product?.price || 0) * item.quantity).toFixed(2)}</span></div>
                  <button className={styles.removeBtn} onClick={() => dispatch(removeFromCart(item.product.id))}>✕</button>
                </div>
              ))}
            </div>
            <div className={styles.orderForm}>
              <div className={styles.summary}>
                <h2>Детали заказа</h2>
                <div className={styles.row}><span>{totalItems} шт.</span></div>
                <div className={styles.totalRow}><span>Итого</span><span className={styles.totalPrice}>${totalPrice.toFixed(2)}</span></div>
              </div>
              
              {!success ? (
                <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                  <div className={styles.field}>
                    <input {...register('name',{required:true})} placeholder="Имя" className={styles.input} />
                    {errors.name && <span className={styles.err}>Обязательно</span>}
                  </div>
                  
                  <div className={styles.field}>
                    <input 
                      type="tel" 
                      placeholder="+7 (___) ___-__-__" 
                      className={styles.input}
                      value={phone}
                      onChange={handlePhoneChange}
                      maxLength={18} 
                      required 
                    />
                    {phone.length < 18 && <span className={styles.err}>Введите полный номер</span>}
                  </div>

                  <div className={styles.field}>
                    <input {...register('email',{required:true,pattern:/^\S+@\S+$/i})} placeholder="Email" className={styles.input} />
                    {errors.email && <span className={styles.err}>Неверный email</span>}
                  </div>
                  
                  <button type="submit" className={styles.submitBtn} disabled={orderStatus==='loading' || phone.length < 18}>
                    {orderStatus==='loading'?'Обработка...':'Оформить заказ'}
                  </button>
                </form>
              ) : (
                <div className={styles.successMsg}>
                  <h3>Поздравляем!</h3>
                  <p>Ваш заказ успешно оформлен!</p>
                  <button className={styles.continueBtn} onClick={()=>{setSuccess(false);dispatch(clearCart())}}>Продолжить покупки</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Contact />
      
      {success && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <button className={styles.closeBtn} onClick={()=>{setSuccess(false);dispatch(clearCart())}}>✕</button>
            <h3 className={styles.modalTitle}>Поздравляем!</h3>
            <p className={styles.modalText}>Ваш заказ успешно оформлен на сайте.<br/>Менеджер свяжется с вами в ближайшее время для подтверждения.</p>
            <button className={styles.modalBtn} onClick={()=>{setSuccess(false);dispatch(clearCart())}}>Заказ оформлен</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;