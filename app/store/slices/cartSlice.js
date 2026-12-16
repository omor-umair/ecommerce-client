import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  if (typeof window === 'undefined') return [];
  try {
    const savedCart = localStorage.getItem('redux_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    return [];
  }
};

const saveCartToStorage = (items) => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('redux_cart', JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }
};

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const {
        quantity = 1,
        selectedSize = null,
        selectedColor = null,
        ...product
      } = action.payload;

      const qtyToAdd = Math.max(1, Number(quantity) || 1);

      const existingItem = state.items.find(
        (item) =>
          item.id === product.id &&
          (item.selectedSize ?? null) === selectedSize &&
          (item.selectedColor ?? null) === selectedColor
      );

      if (existingItem) {
        existingItem.quantity += qtyToAdd;
      } else {
        state.items.push({
          ...product,
          selectedSize,
          selectedColor,
          quantity: qtyToAdd,
        });
      }

      saveCartToStorage(state.items);
    },

    updateQuantity: (state, action) => {
      const { id, selectedSize, selectedColor, quantity } = action.payload;
      
      const item = state.items.find(
        (i) =>
          i.id === id &&
          (i.selectedSize ?? null) === (selectedSize ?? null) &&
          (i.selectedColor ?? null) === (selectedColor ?? null)
      );

      if (item) {
        if (quantity <= 0) {
          // কোয়ান্টিটি ০ বা তার কম হলে আইটেমটি কার্ট থেকে রিমুভ হয়ে যাবে
          state.items = state.items.filter(
            (i) =>
              !(
                i.id === id &&
                (i.selectedSize ?? null) === (selectedSize ?? null) &&
                (i.selectedColor ?? null) === (selectedColor ?? null)
              )
          );
        } else {
          item.quantity = quantity;
        }
      }
      
      // পরিবর্তন হওয়ার পর localStorage আপডেট
      saveCartToStorage(state.items);
    },

    removeFromCart: (state, action) => {
      const { id, selectedSize, selectedColor } = action.payload;
      
      state.items = state.items.filter(
        (i) =>
          !(
            i.id === id &&
            (i.selectedSize ?? null) === (selectedSize ?? null) &&
            (i.selectedColor ?? null) === (selectedColor ?? null)
          )
      );
      
      // পরিবর্তন হওয়ার পর localStorage আপডেট
      saveCartToStorage(state.items);
    },

    clearCart: (state) => {
      state.items = [];
      saveCartToStorage([]);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;