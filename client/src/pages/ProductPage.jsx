import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { MAX_QUANTITY, useBag } from "../bag/BagContext";
import Window from "../components/Window";
import ProductImage from "../components/ProductImage";
import { HeartIcon } from "../components/MemberIcons";

export default function ProductPage() {
  const { id } = useParams();
  const { addItem } = useBag();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(0); // how many were just added (0 = none)

  useEffect(() => {
    setProduct(null);
    setError("");
    setQuantity(1);
    setAdded(0);
    apiFetch(`/products/${id}`)
      .then((data) => setProduct(data.product))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return (
      <Window title="404 · item not found">
        <div className="panel">
          <p className="error">{error}</p>
          <Link to="/shop">Back to the shop</Link>
        </div>
      </Window>
    );
  }

  if (!product) return <p className="muted">Loading...</p>;

  const isBlindBox = product.category === "blind box";
  const maxQuantity = Math.min(MAX_QUANTITY, product.stock);

  function handleAdd() {
    addItem(product, quantity);
    setAdded(quantity);
  }

  return (
    <>
      <div className="product-layout">
        <div className="product-photo">
          <ProductImage product={product} />
        </div>

        <div className="product-side">
          <Window title={product.name.toLowerCase()}>
            <div className="panel product-buy">
              <p className="tag">Sound Stitch · Series 01</p>
              <h1>{product.name}</h1>
              <p className="price price-big">
                {formatMoney(product.priceCents)}
              </p>
              <p>{product.description}</p>

              {product.stock === 0 ? (
                <p className="error">Sold out for now.</p>
              ) : (
                <div className="buy-row">
                  <div className="stepper">
                    <button
                      onClick={() => setQuantity((q) => q - 1)}
                      disabled={quantity <= 1}
                      aria-label="One less"
                    >
                      −
                    </button>
                    <output aria-live="polite" aria-label="Quantity">
                      {quantity}
                    </output>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      disabled={quantity >= maxQuantity}
                      aria-label="One more"
                    >
                      +
                    </button>
                  </div>
                  <button className="pill pill-add" onClick={handleAdd}>
                    Add {quantity} to bag
                  </button>
                </div>
              )}

              {added > 0 && (
                <p className="success" role="status">
                  Added {added} to your bag. <Link to="/bag">View bag</Link>
                </p>
              )}
            </div>
          </Window>

          {isBlindBox && (
            <Window title="new message!" variant="lilac" buttons={1}>
              <p className="message">
                <HeartIcon />
                Who's inside? It's a surprise. Collect all 3 club members.
              </p>
            </Window>
          )}
        </div>
      </div>

      <div className="product-lower">
        <Window title="details">
          <div className="panel details">
            <div>
              <p className="tag">
                {isBlindBox ? "About the figure" : "About this item"}
              </p>
              <p>{product.about || product.description}</p>
            </div>
            {product.includes.length > 0 && (
              <div>
                <p className="tag">What's inside</p>
                <ul className="dot-list">
                  {product.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Window>

        {isBlindBox && (
          <section className="sticky-note" aria-label="good to know">
            <span className="sticky-tape" aria-hidden="true" />
            <div className="sticky-paper">
              <h2>good to know:</h2>
              <ul>
                <li>Boxes are random, no peeking</li>
                <li>Collect all 3 members</li>
                <li>Demo store: test checkout only, nothing ships</li>
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
