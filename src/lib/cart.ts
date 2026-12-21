export interface CartItem {
  productId: string;
  quantity: number;
}

const getCartKey = (userId?: string) =>
  userId ? `pixelmart-cart-${userId}` : null;

export const getCart = (userId?: string): CartItem[] => {
  if (typeof window === "undefined") return [];

  const key = getCartKey(userId);
  if (!key) return [];

  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
};

export const addToCart = (productId: string, userId?: string) => {
  const key = getCartKey(userId);
  if (!key) return;

  const cart = getCart(userId);
  const existingItem = cart.find(
    (item) => item.productId === productId
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  localStorage.setItem(key, JSON.stringify(cart));
};

export const updateCartQuantity = (
  productId: string,
  quantity: number,
  userId?: string
) => {
  const key = getCartKey(userId);
  if (!key) return;

  const cart = getCart(userId).map((item) =>
    item.productId === productId
      ? { ...item, quantity }
      : item
  );

  localStorage.setItem(key, JSON.stringify(cart));
};

export const removeFromCart = (productId: string, userId?: string) => {
  const key = getCartKey(userId);
  if (!key) return;

  const cart = getCart(userId).filter(
    (item) => item.productId !== productId
  );

  localStorage.setItem(key, JSON.stringify(cart));
};

export const clearCart = (userId?: string) => {
  const key = getCartKey(userId);
  if (!key) return;

  localStorage.removeItem(key);
};
