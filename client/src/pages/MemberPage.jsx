import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api";
import { useBag } from "../bag/BagContext";
import Window from "../components/Window";
import ProductImage from "../components/ProductImage";
import MemberPlaylist from "../components/MemberPlaylist";
// 1 -> "01", for "MEMBER NO.01"
import MemberExtras from "../components/MemberExtras";

function pad(number) {
  return String(number).padStart(2, "0");
}

export default function MemberPage() {
  const { slug } = useParams(); // "neveah" from /club/neveah
  const { addItem } = useBag();

  const [member, setMember] = useState(null);
  const [members, setMembers] = useState([]);
  const [blindBox, setBlindBox] = useState(null);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  // Load this member, the whole club (for the arrows + more files), and the blind box
  useEffect(() => {
    setMember(null);
    setError("");
    setAdded(false);

    Promise.all([
      apiFetch(`/members/${slug}`),
      apiFetch("/members"),
      apiFetch("/products"),
    ])
      .then(([one, all, shop]) => {
        setMember(one.member);
        setMembers(all.members);
        setBlindBox(
          shop.products.find((p) => p.category === "blind box") || null,
        );
      })
      .catch((err) => setError(err.message));
  }, [slug]);

  // Fade the page background to this member's color, and undo it when leaving
  useEffect(() => {
    if (!member) return;
    document.body.style.setProperty("--page-end", member.folderColor);
    return () => document.body.style.removeProperty("--page-end");
  }, [member]);

  if (error) {
    return (
      <Window title="member files › not found">
        <div className="panel">
          <p className="error">{error}</p>
          <Link to="/club">Back to the club</Link>
        </div>
      </Window>
    );
  }

  if (!member || members.length === 0) {
    return <p className="muted">Opening file...</p>;
  }

  // The ◁ ID ▷ arrows go to the previous / next member, wrapping around
  const i = members.findIndex((m) => m.slug === member.slug);
  const prevMember = members[(i - 1 + members.length) % members.length];
  const nextMember = members[(i + 1) % members.length];
  const others = members.filter((m) => m.slug !== member.slug);

  function handleGetAll() {
    addItem(blindBox, 3);
    setAdded(true);
  }

  return (
    <div
      className="member-page"
      style={{ "--folder": member.folderColor, "--accent": member.accentColor }}
    >
      <Window title={`member files › ${member.slug}`}>
        <div className="panel">
          <div className="member-folder">
            <span className="folder-tab">{member.name}</span>
            <div className="member-folder-body">
              <div className="polaroid-record">
                <span className="record" aria-hidden="true" />
                <img src={member.image} alt={`${member.name}'s polaroid`} />
              </div>
              <div className="member-intro">
                <p className="tag">Member no.{pad(member.number)}</p>
                <h1>
                  {member.greeting} <span>{member.name}.</span>
                </h1>
                <p>{member.intro}</p>
              </div>
            </div>
          </div>
        </div>
      </Window>

      <div className="member-layout">
        <div className="member-column">
          <Window title="my profile">
            <div className="id-switcher">
              <Link
                to={`/club/${prevMember.slug}`}
                className="arrow-link"
                aria-label={`Previous member: ${prevMember.name}`}
              >
                ◁
              </Link>
              <span className="pixel">ID: NO.{pad(member.number)}</span>
              <Link
                to={`/club/${nextMember.slug}`}
                className="arrow-link"
                aria-label={`Next member: ${nextMember.name}`}
              >
                ▷
              </Link>
            </div>

            <dl className="profile-list">
              <div>
                <dt>Year:</dt>
                <dd>{member.year}</dd>
              </div>
              <div>
                <dt>Role:</dt>
                <dd>{member.role}</dd>
              </div>
              <div>
                <dt>Listening to:</dt>
                <dd>{member.listeningTo}</dd>
              </div>
              <div>
                <dt>Wearing:</dt>
                <dd>{member.signaturePiece}</dd>
              </div>
            </dl>
          </Window>

          <Window title="more files">
            <ul className="file-links">
              {others.map((other) => (
                <li key={other.id}>
                  <Link
                    to={`/club/${other.slug}`}
                    className="file-link"
                    style={{ "--folder": other.folderColor }}
                  >
                    <span
                      className="avatar"
                      style={{ background: other.folderColor }}
                    >
                      <img src={other.image} alt="" />
                    </span>
                    {other.name}{" "}
                    <span className="no">· no.{pad(other.number)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Window>

          <Window title="find me in a box">
            <div className="panel panel-tight find-box">
              {blindBox && <ProductImage product={blindBox} />}
              <p>{member.name} is 1 of 3 in the Back 2 School blind box.</p>
              {blindBox && (
                <>
                  <Link to={`/shop/${blindBox.id}`} className="pill pill-wide">
                    Shop the box
                  </Link>
                  <button
                    className="pill pill-green pill-wide"
                    onClick={handleGetAll}
                  >
                    {added ? "3 boxes added!" : "Get all 3"}
                  </button>
                  <p className="muted">
                    3 boxes, 3 chances to collect the whole club. Boxes are
                    random, so doubles can happen.
                  </p>
                </>
              )}
            </div>
          </Window>
        </div>

        <div className="member-column">
          <MemberPlaylist member={member} />
          <MemberExtras member={member} />
        </div>
      </div>
    </div>
  );
}
