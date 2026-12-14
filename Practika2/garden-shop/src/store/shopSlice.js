import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3333';

import img1 from '../assets/images/All products/1All products.png'; // Секатор
import img2 from '../assets/images/All products/2All products.png'; // Совок для ягод
import img3 from '../assets/images/All products/3All products.png'; // Перчатки
import img4 from '../assets/images/All products/4All products.png'; // Ножовка
import img5 from '../assets/images/All products/5All products.png'; // Лопата
import img6 from '../assets/images/All products/6All products.png'; // Вилы
import img7 from '../assets/images/All products/7All products.png'; // Веревка
import img8 from '../assets/images/All products/8All products.png'; // Термометр
import img9 from '../assets/images/All products/9All products.png'; // Мостик
import img10 from '../assets/images/All products/10All products.png'; // Корзина
import img11 from '../assets/images/All products/11All products.png'; // Замок

const PRODUCT_IMAGES = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11];

const CATEGORY_BY_INDEX = {
  0: 4, 1: 5, 2: 5, 3: 4, 4: 4,
  5: 4, 6: 1, 7: 1, 8: 3, 9: 2, 10: 3
};

const PRODUCT_TRANSLATIONS = {
  "Savannah Summer Annual Collection": {
    title: "Секатор садовый профессиональный",
    description: "Высококачественный секатор с лезвием из высокоуглеродистой стали. Эргономичные рукоятки с мягким покрытием обеспечивают комфорт при длительной работе. Идеален для обрезки ветвей диаметром до 2 см."
  },
  "Angelonia angustifolia Archangel™ White": {
    title: "Совок для сбора ягод пластиковый",
    description: "Удобный пластиковый совок-гребенка для быстрого и бережного сбора ягод (черники, брусники, клюквы). Легкий, прочный и легко моется. Незаменимый помощник в сезон сбора урожая."
  },
  "Angelonia angustifolia Archangel™ Blue Bicolor": {
    title: "Перчатки садовые рабочие",
    description: "Прочные рабочие перчатки с нитриловым точечным покрытием для надежного захвата инструментов. Защищают руки от грязи, шипов и влаги, сохраняя чувствительность пальцев."
  },
  "Afternoon Tea Annual Collection": {
    title: "Ножовка садовая криволинейная",
    description: "Садовая ножовка с изогнутым полотном для спиливания ветвей в труднодоступных местах. Закаленная сталь и трехгранная заточка зубьев обеспечивают быстрый и чистый рез."
  },
  "Angelonia Angelissa™ Rose": {
    title: "Лопата штыковая стальная",
    description: "Надежная штыковая лопата с закаленным режущим краем. Деревянный черенок удобно лежит в руке. Предназначена для перекопки почвы, выкапывания ям и работы с плотным грунтом."
  },
  "Lantana camara Landmark™ Rose Sunrise": {
    title: "Вилы садовые четырехзубые",
    description: "Классические садовые вилы с четырьмя прочными зубьями. Идеальны для рыхления тяжелой почвы, перекопки грядок и работы с компостом. Долговечная конструкция."
  },
  "Salvia `Wendy`s Wish`": {
    title: "Веревка джутовая натуральная",
    description: "Натуральная джутовая веревка для подвязки растений, создания опор и садового декора. Экологически чистый материал, прочный на разрыв и устойчивый к воздействию влаги."
  },
  "Datura metel \"Belle Blanche\"": {
    title: "Термометр уличный деревянный",
    description: "Стильный уличный термометр в деревянном корпусе. Точно показывает температуру воздуха. Станет отличным дополнением к оформлению беседки, веранды или стены дома."
  },
  "Amaryllis \"Spartacus,\" one bulb in nursery pot": {
    title: "Мостик декоративный кованый",
    description: "Элегантный кованый мостик для украшения садовых дорожек и водоемов. Прочная металлическая конструкция с деревянным настилом. Придаст вашему саду уникальный шарм."
  },
  "Amaryllis \"Picotee,\" one bulb in cachepot": {
    title: "Корзина плетеная для цветов",
    description: "Красивая плетеная корзина для букетов или перевозки урожая. Натуральные материалы, аккуратное плетение и удобные ручки. Отлично смотрится как в саду, так и в интерьере."
  },
  "Amaryllis \"Samba,\" one bulb in ceramic cachepot": {
    title: "Замок декоративный керамический",
    description: "Детализированный керамический замок для украшения клумб и альпийских горок. Морозостойкая керамика, ручная роспись. Создаст сказочную атмосферу в вашем уголке сада."
  }
};

const getSavedCart = () => {
  try {
    const saved = localStorage.getItem('gardenShopCart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) { return []; }
};

const saveCart = (cart) => {
  localStorage.setItem('gardenShopCart', JSON.stringify(cart));
};

export const fetchProducts = createAsyncThunk('shop/fetchProducts', async () => {
  const res = await axios.get(`${API_URL}/products/all`);
  return res.data;
});

export const fetchCategories = createAsyncThunk('shop/fetchCategories', async () => {
  const res = await axios.get(`${API_URL}/categories/all`);
  return res.data;
});

export const submitOrder = createAsyncThunk('shop/submitOrder', async (orderData, { rejectWithValue }) => {
  try {
    const res = await axios.post(`${API_URL}/order/send`, orderData);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const shopSlice = createSlice({
  name: 'shop',
  initialState: {
    products: [],
    categories: [],
    status: 'idle',
    cart: getSavedCart(),
    orderStatus: 'idle',
  },
  reducers: {
    addToCart: (state, action) => {
      const newProduct = action.payload;
      const newId = Number(newProduct.id);
      const existingItem = state.cart.find(item => Number(item.product.id) === newId);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ 
          product: { ...newProduct, id: newId }, 
          quantity: 1 
        });
      }
      saveCart(state.cart);
    },
    removeFromCart: (state, action) => {
      const idToRemove = Number(action.payload);
      state.cart = state.cart.filter(item => Number(item.product.id) !== idToRemove);
      saveCart(state.cart);
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const targetId = Number(productId);
      const item = state.cart.find(i => Number(i.product.id) === targetId);
      if (item) {
        item.quantity = Math.max(1, Number(quantity));
        saveCart(state.cart);
      }
    },
    clearCart: (state) => {
      state.cart = [];
      saveCart([]);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, s => { s.status = 'loading'; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        const limited = action.payload.slice(0, 11);
        
        state.products = limited.map((p, i) => {
          const translation = PRODUCT_TRANSLATIONS[p.title];
          
          return {
            ...p,
            title: translation ? translation.title : p.title,
            descriptionRu: translation ? translation.description : "Описание скоро появится.",
            
            image: PRODUCT_IMAGES[i],
            categoryId: CATEGORY_BY_INDEX[i]
          };
        });
      })
      .addCase(fetchProducts.rejected, (state, a) => { state.status = 'failed'; })
      .addCase(fetchCategories.fulfilled, (state, a) => { state.categories = a.payload; })
      .addCase(submitOrder.pending, s => { s.orderStatus = 'loading'; })
      .addCase(submitOrder.fulfilled, state => { 
        state.orderStatus = 'succeeded'; 
        state.cart = []; 
        saveCart([]); 
      })
      .addCase(submitOrder.rejected, s => { s.orderStatus = 'failed'; });
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = shopSlice.actions;
export default shopSlice.reducer;