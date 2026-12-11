import { Link } from "react-router-dom";
import Window from "./Window";

export default function MemberFiles({ members }) {
  return (
    <Window title={`member files · ${members.length} items`}>
      <div className="panel">
        <ul className="folder-grid">
          {members.map((member) => (
            <li key={member.id}>
              <Link
                to={`/club/${member.slug}`}
                className="folder"
                style={{ "--folder": member.folderColor }}
              >
                <span className="folder-tab">{member.name}</span>
                <span className="folder-body">
                  <img
                    src={member.image}
                    alt={`Open ${member.name}'s member file`}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
}
