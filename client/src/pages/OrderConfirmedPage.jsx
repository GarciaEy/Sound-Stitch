import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { useBag } from "../bag/BagContext";
import { useAuth } from "../auth/AuthContext";
import Window from "../components/Window";

export default function OrderConfirmedPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id"); // Stripe added this to the URL
  const { clearBag } = useBag();
  const { user } = useAuth();

  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      setError("No checkout session found.");
      return;
    }

    // Ask OUR server to verify the payment with Stripe and save the order
    apiFetch("/checkout/confirm", { method: "POST", body: { sessionId } })
      .then((data) => {
        setOrder(data.order);
        clearBag(); // paid, so empty the bag
      })
      .catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  if (error) {
    return (
      <Window title="order · something went wrong">
        <div className="panel">
          <p className="error">{error}</p>
          <Link to="/bag">Back to my bag</Link>
        </div>
      </Window>
    );
  }

  if (!order) return <p className="muted">Confirming your order...</p>;

  return (
    <Window title={`order confirmed · #${order.id}`}>
      <div className="panel confirmed">
        <p className="tag">Order #{order.id} · paid</p>
        <h1>Welcome to the club!</h1>
        <p style={{ marginTop: "1rem" }}>
          Thanks for your order. A confirmation is headed to {order.email}.
        </p>

        <div className="confirmed-items">
          <ul className="dot-list">
            {order.items.map((item) => (
              <li key={item.id}>
                {item.quantity} × {item.product.name} (
                {formatMoney(item.unitPriceCents)} each)
              </li>
            ))}
          </ul>
          <p style={{ marginTop: "1rem" }}>
            Total paid:{" "}
            <strong className="price">{formatMoney(order.totalCents)}</strong>
          </p>
        </div>

        <div className="button-row">
          {user ? (
            <Link to="/locker" className="pill">
              See it in my locker
            </Link>
          ) : (
            <Link to="/locker" className="pill">
              Join the club to save your orders
            </Link>
          )}
          <Link to="/club" className="pill pill-blue">
            Meet the club
          </Link>
        </div>
      </div>
    </Window>
  );
}
