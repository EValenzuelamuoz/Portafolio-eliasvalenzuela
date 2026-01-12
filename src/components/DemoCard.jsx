import { Link } from "react-router-dom";

export default function DemoCard({ title, description, to, tag }) {
  return (
    <div className="demo-card">
      {tag && <span className="demo-tag">{tag}</span>}
      <h3 className="demo-title">{title}</h3>
      <p className="demo-description">{description}</p>
      <div className="demo-actions">
        <Link to={to} className="btn btn-primary">
          Ver demo
        </Link>
      </div>
    </div>
  );
}
