import Window from "./Window";
import { HeartIcon, NoteIcon, StarIcon, XIcon } from "./MemberIcons";

export default function MemberExtras({ member }) {
  return (
    <div className="member-extras">
      {/* ---------- Likes ---------- */}
      <Window title="♡ likes">
        <div className="panel panel-tight">
          <ul className="likes">
            {member.likes.map((like) => (
              <li key={like}>
                <HeartIcon />
                <span>{like}</span>
              </li>
            ))}
          </ul>
        </div>
      </Window>

      {/* ---------- Dislikes ---------- */}
      <section className="sticky-note" aria-label="dislikes">
        <span className="sticky-tape" aria-hidden="true" />
        <div className="sticky-paper">
          <h2>dislikes, ugh:</h2>
          <ul>
            {member.dislikes.map((dislike) => (
              <li key={dislike}>
                <XIcon />
                <span>{dislike}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Traits ---------- */}
      <Window title="☆ traits" variant="aqua">
        <div className="panel panel-tight">
          <ul className="trait-tags">
            {member.traits.map((trait) => (
              <li key={trait}>{trait}</li>
            ))}
          </ul>

          <dl className="trait-list">
            <div>
              <span className="icon-aqua">
                <StarIcon />
              </span>
              <dt>major</dt>
              <dd>{member.major}</dd>
            </div>
            <div>
              <span className="icon-pink">
                <StarIcon />
              </span>
              <dt>club role</dt>
              <dd>{member.role}</dd>
            </div>
            <div>
              <span className="icon-green">
                <NoteIcon />
              </span>
              <dt>signature sound</dt>
              <dd>{member.signatureSound}</dd>
            </div>
            <div>
              <span className="icon-green">
                <StarIcon />
              </span>
              <dt>signature piece</dt>
              <dd>{member.signaturePiece}</dd>
            </div>
          </dl>
        </div>
      </Window>
    </div>
  );
}
