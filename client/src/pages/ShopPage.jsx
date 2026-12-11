import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { useBag } from "../bag/BagContext";
import Window from "../components/Window";
import ProductImage from "../components/ProductImage";

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useBag();

  useEffect(() => {
    apiFetch("/products")
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Split the catalog: the one blind box gets the big card, merch gets the grid
  const blindBox = products.find((p) => p.category === "blind box");
  const merch = products.filter((p) => p.category === "merch");

  function handleAdd(product) {
    addItem(product);
    setAddedId(product.id);
  }

  function addLabel(product) {
    if (product.stock === 0) return "Sold out";
    return addedId === product.id ? "Added!" : "Add to bag";
  }

  return (
    <>
      <Window title="the record shop">
        <div className="panel shop-hero">
          <span className="big-record" aria-hidden="true" />
          <p className="tag">Series 01 · Back 2 School</p>
          <h1>Shop the series</h1>
          <p>The Back 2 School blind box, plus a little club merch.</p>
        </div>
      </Window>

      {loading && <p className="muted">Loading the shop...</p>}
      {error && <p className="error">{error}</p>}

      {blindBox && (
        <Window title="the blind box">
          <div className="panel feature">
            <ProductImage product={blindBox} />
            <div>
              <h2>{blindBox.name}</h2>
              <p className="price price-big">
                {formatMoney(blindBox.priceCents)}
              </p>
              <p>{blindBox.description}</p>
              <div className="button-row">
                <button
                  className="pill"
                  onClick={() => handleAdd(blindBox)}
                  disabled={blindBox.stock === 0}
                >
                  {addLabel(blindBox)}
                </button>
                <Link to={`/shop/${blindBox.id}`} className="pill pill-white">
                  View details
                </Link>
              </div>
            </div>
          </div>
        </Window>
      )}

      <div className="shop-lower">
        <Window title="club merch">
          <div className="panel panel-tight">
            <ul className="merch-grid">
              {merch.map((product, i) => (
                <li key={product.id} className="merch-card">
                  <Link to={`/shop/${product.id}`}>
                    <ProductImage product={product} index={i + 1} />
                  </Link>
                  <h3>
                    <Link to={`/shop/${product.id}`}>{product.name}</Link>
                  </h3>
                  <span className="price">
                    {formatMoney(product.priceCents)}
                  </span>
                  <button
                    className="pill pill-small pill-wide"
                    onClick={() => handleAdd(product)}
                    disabled={product.stock === 0}
                  >
                    {addLabel(product)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Window>

        <Window title="blind box 101" variant="aqua">
          <div className="panel panel-tight">
            <ol className="steps">
              <li>
                <span className="step-number" aria-hidden="true">
                  1
                </span>
                <div>
                  <h3>Pick a box</h3>
                  <p>Every box looks the same from the outside.</p>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">
                  2
                </span>
                <div>
                  <h3>Unbox it</h3>
                  <p>One of 3 club members is waiting inside.</p>
                </div>
              </li>
              <li>
                <span className="step-number" aria-hidden="true">
                  3
                </span>
                <div>
                  <h3>Collect them all</h3>
                  <p>Trade with friends to finish your set.</p>
                </div>
              </li>
            </ol>
            <Link to="/help#faq">» read the full FAQ</Link>
          </div>
        </Window>
      </div>
    </>
  );
}
