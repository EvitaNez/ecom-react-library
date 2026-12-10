import React, { useState } from "react";
import { Link } from "react-router-dom";

const TAX_RATE = 0.1;

function formatCurrency(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

const Cart = ({ cart, onQuantityChange, onRemove, onCheckout }) => {
  const [orderPlaced, setOrderPlaced] = useState(null);
  const subtotalCents = cart.reduce((total, item) => {
    const unitPrice = item.salePrice ?? item.originalPrice;
    return total + Math.round(unitPrice * 100) * item.quantity;
  }, 0);
  const taxCents = Math.round(subtotalCents * TAX_RATE);
  const totalCents = subtotalCents + taxCents;

  if (orderPlaced) {
    return (
      <main id="books__main">
        <div className="container cart__empty" role="status">
          <h2>Order confirmed</h2>
          <p>Your demo order has been placed.</p>
          <p>Subtotal: {formatCurrency(orderPlaced.subtotalCents)}</p>
          <p>Tax (10%): {formatCurrency(orderPlaced.taxCents)}</p>
          <p>Total: {formatCurrency(orderPlaced.totalCents)}</p>
          <Link to="/books">Continue browsing</Link>
        </div>
      </main>
    );
  }

  function handleCheckout() {
    setOrderPlaced({ subtotalCents, taxCents, totalCents });
    onCheckout();
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <h2 className="cart__title">Cart</h2>
            {cart.length === 0 ? (
              <div className="cart__empty">
                <p>Your cart is empty.</p>
                <Link to="/books">Browse books</Link>
              </div>
            ) : (
              <>
                <div className="cart">
                  <div className="cart__header">
                    <span className="cart__book">Book</span>
                    <span className="cart__quantity">Quantity</span>
                    <span className="cart__total">Price</span>
                  </div>
                  <div className="cart__body">
                    {cart.map((item) => {
                      const unitPrice = item.salePrice ?? item.originalPrice;
                      const unitPriceCents = Math.round(unitPrice * 100);

                      return (
                        <div className="cart__item" key={item.id}>
                          <div className="cart__book">
                            <img
                              src={item.url}
                              className="cart__book--img"
                              alt={item.title}
                            />
                            <div className="cart__book--info">
                              <span className="cart__book--title">
                                {item.title}
                              </span>
                              <span className="cart__book--price">
                                {formatCurrency(unitPriceCents)} each
                              </span>
                              <button
                                className="cart__book--remove"
                                type="button"
                                onClick={() => onRemove(item.id)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                          <div className="cart__quantity">
                            <button
                              className="cart__quantity-control"
                              type="button"
                              aria-label={`Decrease quantity of ${item.title}`}
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                onQuantityChange(item.id, item.quantity - 1)
                              }
                            >
                              −
                            </button>
                            <input
                              type="number"
                              min="1"
                              step="1"
                              value={item.quantity}
                              className="cart__input"
                              aria-label={`Quantity of ${item.title}`}
                              onChange={(event) => {
                                const quantity = Number(event.target.value);
                                if (Number.isInteger(quantity) && quantity >= 1) {
                                  onQuantityChange(item.id, quantity);
                                }
                              }}
                            />
                            <button
                              className="cart__quantity-control"
                              type="button"
                              aria-label={`Increase quantity of ${item.title}`}
                              onClick={() =>
                                onQuantityChange(item.id, item.quantity + 1)
                              }
                            >
                              +
                            </button>
                          </div>
                          <div className="cart__total">
                            {formatCurrency(unitPriceCents * item.quantity)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="total">
                  <div className="total__item total__sub-total">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotalCents)}</span>
                  </div>
                  <div className="total__item total__tax">
                    <span>Tax (10%)</span>
                    <span>{formatCurrency(taxCents)}</span>
                  </div>
                  <div className="total__item total__price">
                    <span>Total</span>
                    <span>{formatCurrency(totalCents)}</span>
                  </div>
                  <button
                    className="btn btn__checkout"
                    type="button"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
