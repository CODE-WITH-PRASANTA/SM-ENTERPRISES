import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CART_KEY = "sm_enterprise_cart";
const WISHLIST_KEY = "sm_enterprise_wishlist";

const readStorage = (key) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const ShopContext = createContext(null);

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => readStorage(CART_KEY));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY));
  const [drawer, setDrawer] = useState(null); // "cart" | "wishlist" | null

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* ignore quota errors */
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      /* ignore quota errors */
    }
  }, [wishlist]);

  const toItemSnapshot = (product) => ({
    id: String(product.id),
    slug: product.slug || String(product.id),
    name: product.name || product.title || "Product",
    price: Number(product.price || 0),
    mrp: Number(product.mrp || product.price || 0),
    image: product.images?.[0] || product.image || "",
    stock: Number(product.stock ?? product.quantity ?? 99),
  });

  const addToCart = (product, quantity = 1) => {
    const snap = toItemSnapshot(product);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === snap.id);
      if (existing) {
        const nextQty = Math.min(existing.qty + quantity, snap.stock || 99);
        return prev.map((item) =>
          item.id === snap.id ? { ...item, ...snap, qty: nextQty } : item
        );
      }
      return [...prev, { ...snap, qty: Math.max(1, quantity) }];
    });
  };

  const updateCartQty = (productId, nextQty) => {
    const id = String(productId);
    setCart((prev) => {
      if (nextQty <= 0) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, qty: nextQty } : item
      );
    });
  };

  const removeFromCart = (productId) => {
    const id = String(productId);
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    const snap = toItemSnapshot(product);
    let added = false;
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === snap.id);
      if (exists) {
        added = false;
        return prev.filter((item) => item.id !== snap.id);
      }
      added = true;
      return [snap, ...prev];
    });
    return added;
  };

  const removeFromWishlist = (productId) => {
    const id = String(productId);
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const isWishlisted = (productId) =>
    wishlist.some((item) => item.id === String(productId));

  const getCartQty = (productId) => {
    const entry = cart.find((item) => item.id === String(productId));
    return entry?.qty || 0;
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.qty || 0), 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartTotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0),
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      drawer,
      openCart: () => setDrawer("cart"),
      openWishlist: () => setDrawer("wishlist"),
      closeDrawer: () => setDrawer(null),
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted,
      getCartQty,
      cartCount,
      wishlistCount,
      cartTotal,
    }),
    [cart, wishlist, drawer, cartCount, wishlistCount, cartTotal]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error("useShop must be used inside a ShopProvider");
  }
  return ctx;
};
