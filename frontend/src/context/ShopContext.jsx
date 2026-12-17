/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useCallback } from "react";
import { products } from "../assets/assets";

export const ShopContext = createContext();

const API_URL = "/api";

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee = 10;
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoaded, setOrdersLoaded] = useState(false);

  // Toast notification system
  const showToast = (message, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, duration }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load user profile if token exists
  useEffect(() => {
    if (token) {
      fetch(`${API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setUser(data.user);
            if (data.user.cartData) {
              setCartItems(data.user.cartData);
            }
          }
        })
        .catch(() => {});
    }
  }, [token]);

  // Load orders when token exists
  const fetchOrders = useCallback(() => {
    if (!token) return;
    fetch(`${API_URL}/order/user`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOrders(data.orders);
          setOrdersLoaded(true);
        }
      })
      .catch(() => {});
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchOrders();
    } else {
      setOrders([]);
      setOrdersLoaded(false);
    }
  }, [token, fetchOrders]);

  // Check if a product+size has been ordered
  const isItemOrdered = (itemId, size) => {
    return orders.some((order) =>
      order.items.some((item) => item._id === itemId && item.size === size)
    );
  };

  // Get the order containing a specific item
  const getOrderForItem = (itemId, size) => {
    return orders.find((order) =>
      order.items.some((item) => item._id === itemId && item.size === size)
    );
  };

  const addToCart = (itemId, size) => {
    if (!size) {
      showToast("Please select a size first", "error");
      return;
    }
    setCartItems((prev) => {
      const cartInfo = prev[itemId] ? { ...prev[itemId] } : {};
      cartInfo[size] = (cartInfo[size] || 0) + 1;
      return { ...prev, [itemId]: cartInfo };
    });
    showToast("Item added to cart successfully!", "success");
  };

  const updateQuantity = (itemId, size, quantity) => {
    setCartItems((prev) => {
      const cartInfo = prev[itemId] ? { ...prev[itemId] } : {};
      if (quantity <= 0) {
        delete cartInfo[size];
      } else {
        cartInfo[size] = quantity;
      }
      return { ...prev, [itemId]: cartInfo };
    });
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        totalCount += cartItems[itemId][size];
      }
    }
    return totalCount;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);
      if (itemInfo) {
        for (const size in cartItems[itemId]) {
          totalAmount += itemInfo.price * cartItems[itemId][size];
        }
      }
    }
    return totalAmount;
  };

  const getCartItems = () => {
    const items = [];
    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);
      if (itemInfo) {
        for (const size in cartItems[itemId]) {
          items.push({
            _id: itemId,
            name: itemInfo.name,
            image: itemInfo.image[0],
            price: itemInfo.price,
            size,
            quantity: cartItems[itemId][size],
          });
        }
      }
    }
    return items;
  };

  const clearCart = () => {
    setCartItems({});
    showToast("Cart cleared", "info");
  };

  const login = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (data.success) {
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      if (data.user.cartData) {
        setCartItems(data.user.cartData);
      }
      showToast("Welcome back! Login successful.", "success");
    }
    return data;
  };

  const register = async (name, email, password) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (data.success) {
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      showToast("Account created successfully!", "success");
    }
    return data;
  };

  const logout = () => {
    setToken("");
    setUser(null);
    setCartItems({});
    localStorage.removeItem("token");
    showToast("Logged out successfully", "info");
  };

  const placeOrder = async (address, paymentMethod) => {
    if (!token) {
      return { success: false, message: "Please login to place an order" };
    }

    const items = getCartItems();
    const amount = getCartAmount() + delivery_fee;

    const endpoint = paymentMethod === "Stripe" ? "place-stripe" : "place";

    const res = await fetch(`${API_URL}/order/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items, amount, address }),
    });
    const data = await res.json();
    if (data.success) {
      clearCart();
      fetchOrders(); // Refresh orders after placing new one
      showToast("Order placed successfully! 🎉", "success");
    }
    return data;
  };

  const value = {
    products,
    currency,
    delivery_fee,
    cartItems,
    addToCart,
    updateQuantity,
    getCartCount,
    getCartAmount,
    getCartItems,
    clearCart,
    token,
    user,
    login,
    register,
    logout,
    placeOrder,
    orders,
    ordersLoaded,
    isItemOrdered,
    getOrderForItem,
    toasts,
    showToast,
    removeToast,
  };

  return <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>;
};

export default ShopContextProvider;
