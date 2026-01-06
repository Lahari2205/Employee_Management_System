import { Link } from "react-router-dom";

export default function Sidebar({ links }) {
  return (
    <div className="sidebar">
      

      {links.map((link) => (
        <Link key={link.name} to={link.path}>
          {link.name}
        </Link>
      ))}
    </div>
  );
}
