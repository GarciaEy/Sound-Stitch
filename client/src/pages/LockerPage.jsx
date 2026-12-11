import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { useAuth } from "../auth/AuthContext";
import Window from "../components/Window";
import { JoinForm, SignInForm } from "../components/AuthForms";

export default function LockerPage() {
  const { user, loading } = useAuth();

  // Wait until we know whether a saved login is still good
  if (loading) return <p className="muted">Opening your locker...</p>;

  return user ? <MyOrders /> : <SignInOrJoin />;
}

// ---------- Logged out ----------
function SignInOrJoin() {
  const navigate = useNavigate();
  const location = useLocation();

  // Came from "Sign in to check out"? Go back to the bag afterward.
  function handleDone() {
    if (location.state?.from) navigate(location.state.from, { replace: true });
    // otherwise stay here: the page switches to "my orders" on its own
  }

  return (
    <div className="locker-grid">
      <div className="locker-intro">
        <Window title="my locker">
          <div className="panel">
            <p className="tag">Members only</p>
            <h1>Your locker</h1>
            <p>
              Sign in to see your past orders, or join the club in two seconds.
            </p>
          </div>
        </Window>
      </div>

      <Window title="sign in">
        <div className="panel">
          <SignInForm onDone={handleDone} />
        </div>
      </Window>

      <Window title="join the club" variant="aqua">
        <div className="panel">
          <JoinForm onDone={handleDone} />
        </div>
      </Window>
    </div>
  );
}

// ---------- Logged in ----------
function MyOrders() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/orders")
      .then((data) => setOrders(data.orders))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const nickname = user.email.split("@")[0]; // "tester1@example.com" -> "tester1"

  return (
    <>
      <Window title={`my locker · ${user.email}`}>
        <div className="panel locker-head">
          <div>
            <p className="tag">Club member</p>
            <h1>Hey, {nickname}!</h1>
            <p>Here's everything you've picked up from the club.</p>
          </div>
          <button className="pill pill-white" onClick={logout}>
            Log out
          </button>
        </div>
      </Window>

      <Window title="past orders">
        <div className="panel panel-tight">
          {loading && <p className="muted">Loading your orders...</p>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && orders.length === 0 && (
            <p>No orders yet. Your first blind box is waiting!</p>
          )}

          {orders.length > 0 && (
            <div className="table-scroll">
              <table className="orders">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Date</th>
                    <th className="col-items">Items</th>
                    <th>Status</th>
                    <th className="col-total">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="order-number">#{order.id}</td>
                      <td>
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td className="col-items">
                        <ul className="order-items">
                          {order.items.map((item) => (
                            <li key={item.id}>
                              {item.quantity} × {item.product.name}
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td>
                        <span className="status">{order.status}</span>
                      </td>
                      <td className="col-total price">
                        {formatMoney(order.totalCents)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Window>
    </>
  );
}
