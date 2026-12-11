import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";
import { formatMoney } from "../money";
import { useBag } from "../bag/BagContext";
import Window from "../components/Window";
import ProductImage from "../components/ProductImage";
import NowPlaying from "../components/NowPlaying";
import BuddyList from "../components/BuddyList";
import MemberFiles from "../components/MemberFiles";
import Guestbook from "../components/GuestBook";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedId, setAddedId] = useState(null);
  const { addItem } = useBag();

  useEffect(() => {
    Promise.all([apiFetch("/products"), apiFetch("/members")])
      .then(([productData, memberData]) => {
        setProducts(productData.products);
        setMembers(memberData.members);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function handleAdd(product) {
    addItem(product);
    setAddedId(product.id);
  }

  return (
    <>
      <Window title="welcome · Sound Stitch Blind Box Series">
        <div className="panel hero">
          <div>
            <p className="tag">Series 01: Back 2 School</p>
            <h1>Welcome to the club</h1>
            <p className="hero-intro">
              Meet Neveah, Saint and Imani: three members of a campus music
              club, each with a sound and a look to match. Every Back 2 School
              blind box hides one of them.
            </p>
            <div className="button-row">
              <Link to="/shop" className="pill">
                Shop the series
              </Link>
              <Link to="/club" className="pill pill-blue">
                Meet the club
              </Link>
            </div>
          </div>

          <div className="hero-polaroids">
            {members.map((member) => (
              <Link key={member.id} to={`/club/${member.slug}`}>
                <img
                  className={`polaroid-${member.number}`}
                  src={member.image}
                  alt={`${member.name}'s member polaroid`}
                />
              </Link>
            ))}
          </div>
        </div>
      </Window>

      <Window title="new in the shop · series 01">
        <div className="panel">
          {loading && <p className="muted">Loading the shop...</p>}
          {error && <p className="error">{error}</p>}

          <ul className="sleeve-grid">
            {products.map((product, i) => (
              <li key={product.id} className="sleeve">
                <Link to={`/shop/${product.id}`} className="sleeve-art">
                  <ProductImage product={product} index={i} />
                  <span className="sleeve-vinyl" aria-hidden="true" />
                </Link>

                <div className="sleeve-info">
                  <Link to={`/shop/${product.id}`}>{product.name}</Link>
                  <span className="price">
                    {formatMoney(product.priceCents)}
                  </span>
                </div>

                <button
                  className="pill pill-small pill-wide"
                  onClick={() => handleAdd(product)}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0
                    ? "Sold out"
                    : addedId === product.id
                      ? "Added!"
                      : "Add to bag"}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="home-lower">
          <div className="home-column">
            <NowPlaying members={members} />
            <BuddyList members={members} />
          </div>
          <div className="home-column">
            <MemberFiles members={members} />
            <Guestbook />
          </div>
        </div>
      </Window>
    </>
  );
}
