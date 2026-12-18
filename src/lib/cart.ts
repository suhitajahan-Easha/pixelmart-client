
export interface CartItem {
  productId: string;
  quantity: number;
}

const CART_KEY = "pixelmart-cart";

export const getCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
};

export const addToCart = (productId: string) => {
  const cart = getCart();
  const existingItem = cart.find(
    (item) => item.productId === productId
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const updateCartQuantity = (
  productId: string,
  quantity: number
) => {
  const cart = getCart().map((item) =>
    item.productId === productId
      ? { ...item, quantity }
      : item
  );

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const removeFromCart = (productId: string) => {
  const cart = getCart().filter(
    (item) => item.productId !== productId
  );

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
};
