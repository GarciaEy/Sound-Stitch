import { Link } from "react-router-dom";
import Window from "./Window";

export default function BuddyList({ members }) {
  return (
    <Window title={`buddy list · ${members.length} online`}>
      <ul className="buddy-list">
        {members.map((member) => (
          <li key={member.id}>
            <Link to={`/club/${member.slug}`} className="buddy">
              <span
                className="avatar"
                style={{ background: member.folderColor }}
              >
                <img src={member.image} alt="" />
              </span>
              <span>
                <span className="buddy-name">{member.name}</span>
                <span className="buddy-status">
                  listening to {member.listeningTo}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Window>
  );
}
