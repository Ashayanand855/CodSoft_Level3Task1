import React from 'react';
import { Link } from 'react-router-dom';
import { useTryOn } from '../context/TryOnContext';
import useRazorpay from '../utils/useRazorpay';
// ✅ safer price parser
const parsePrice = (priceText) => {
  const cleaned = String(priceText || '').replace(/[^\d.]/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
};

// ✅ INR formatter
const formatInr = (value) =>
  `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value)}`;

const CartPage = () => {
  const { cartItems, removeFromCart, updateCartQuantity, clearCart } = useTryOn();
  const { initiatePayment } = useRazorpay();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  );

  const shipping = cartItems.length ? 99 : 0;
  const total = subtotal + shipping;

  // ✅ prevent payment if cart empty
  const handlePayment = () => {
    if (total <= 0) return;
    initiatePayment({ amount: total });
  };

  // ✅ EMPTY CART UI
  if (!cartItems.length) {
    return (
      <section className="container cart-page-container empty-cart">
        <h1>Your Cart</h1>
        <p>Your cart is currently empty.</p>
        <Link to="/collections">
          <button className="btn-black btn-continue-shopping">
            Continue Shopping
          </button>
        </Link>
      </section>
    );
  }

  return (
    <section className="container cart-page-container">
      <h1>Your Cart</h1>

      <div className="cart-layout">
        
        {/* ✅ LEFT SIDE ITEMS */}
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <article key={item.itemKey} className="cart-item-card">
              
              <img
                src={item.image}
                alt={item.name}
                className="cart-item-img"
              />

              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-meta">
                  Size: {item.size} | Color: {item.color}
                </p>
                <p className="cart-item-price">
                  {formatInr(parsePrice(item.price))}
                </p>
              </div>

              {/* ✅ RIGHT SIDE ACTIONS */}
              <div className="cart-item-actions">
                
                {/* Quantity Control */}
                <div className="quantity-control">
                  
                  <button
                    onClick={() =>
                      item.quantity > 1 &&
                      updateCartQuantity(item.itemKey, item.quantity - 1)
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateCartQuantity(item.itemKey, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                {/* Remove */}
                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(item.itemKey)}
                >
                  Remove
                </button>

              </div>
            </article>
          ))}
        </div>

        {/* ✅ RIGHT SIDE SUMMARY */}
        <aside className="cart-summary-card">
          <h2>Order Summary</h2>

          <div className="cart-summary-details">
            <p>
              <span>Subtotal</span>
              <span>{formatInr(subtotal)}</span>
            </p>

            <p>
              <span>Shipping</span>
              <span>{formatInr(shipping)}</span>
            </p>

            <p className="cart-total-row">
              <span>Total</span>
              <span>{formatInr(total)}</span>
            </p>
          </div>

          {/* ✅ Payment */}
          <button
            className="btn-black btn-checkout"
            onClick={handlePayment}
          >
            PROCEED TO PAYMENT
          </button>

          {/* Clear Cart */}
          <button
            className="btn-outline btn-clear-cart"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </aside>

      </div>
    </section>
  );
};

export default CartPage;