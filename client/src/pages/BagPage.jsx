import { useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { MAX_QUANTITY, useBag } from "../bag/BagContext";
import { useAuth } from "../auth/AuthContext";
import Window from "../components/Window";
import ProductImage from "../components/ProductImage";

export default function BagPage() {
  const { items, count, subtotalCents, setQuantity, removeItem } = useBag();
  const { user } = useAuth();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setCheckingOut(true);
    setError("");
    try {
      // Only ids + quantities go to the server. It looks up the real prices.
      const { url } = await apiFetch("/create-checkout-session", {
        method: "POST",
        body: {
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        },
      });
      window.location.href = url; // off to Stripe's checkout page
    } catch (err) {
      setError(err.message);
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <Window title="my bag · empty">
        <div className="panel">
          <h1>Your bag is empty</h1>
          <p style={{ marginTop: "1rem" }}>The club is waiting for you.</p>
          <Link to="/shop" className="pill">
            Shop the series
          </Link>
        </div>
      </Window>
    );
  }

  return (
    <div className="bag-layout">
      <Window title={`my bag · ${count} ${count === 1 ? "item" : "items"}`}>
        <div className="panel panel-tight">
          <div className="bag-head" aria-hidden="true">
            <span />
            <span>Item</span>
            <span>Qty</span>
            <span style={{ textAlign: "right" }}>Price</span>
            <span />
          </div>

          <ul className="bag-items">
            {items.map((item, i) => (
              <li key={item.productId} className="bag-item">
                <ProductImage
                  product={{ ...item, id: item.productId, category: "" }}
                  index={i}
                />

                <div className="bag-item-name">
                  <Link to={`/shop/${item.productId}`}>{item.name}</Link>
                  <p className="price">{formatMoney(item.priceCents)} each</p>
                </div>

                <div className="stepper">
                  <button
                    onClick={() =>
                      setQuantity(item.productId, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    aria-label={`One less ${item.name}`}
                  >
                    −
                  </button>
                  <output aria-live="polite">{item.quantity}</output>
                  <button
                    onClick={() =>
                      setQuantity(item.productId, item.quantity + 1)
                    }
                    disabled={item.quantity >= MAX_QUANTITY}
                    aria-label={`One more ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <p className="line-total price">
                  {formatMoney(item.priceCents * item.quantity)}
                </p>

                <button
                  className="link-button"
                  onClick={() => removeItem(item.productId)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Window>

      <Window title="order summary" variant="aqua">
        <div className="panel panel-tight summary">
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd className="price">{formatMoney(subtotalCents)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>Free</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>$0.00</dd>
            </div>
            <div className="summary-total">
              <dt>Total</dt>
              <dd className="price">{formatMoney(subtotalCents)}</dd>
            </div>
          </dl>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          <div className="checkout-buttons">
            {user ? (
              <button
                className="pill pill-wide"
                onClick={handleCheckout}
                disabled={checkingOut}
              >
                {checkingOut ? "Heading to checkout..." : "Check out"}
              </button>
            ) : (
              <>
                <Link
                  to="/locker"
                  state={{ from: "/bag" }}
                  className="pill pill-wide"
                >
                  Sign in to check out
                </Link>
                <button
                  className="pill pill-white pill-wide"
                  onClick={handleCheckout}
                  disabled={checkingOut}
                >
                  {checkingOut
                    ? "Heading to checkout..."
                    : "Check out as a guest"}
                </button>
              </>
            )}
          </div>

          <p className="test-card">
            Demo store: pay with test card 4242 4242 4242 4242, any future date,
            any CVC. Nothing is charged.
          </p>
        </div>
      </Window>
    </div>
  );
}
