import { Link } from "react-router-dom";

export default function CategoryList({ categories }) {
  return (
    <div className="categories">
      {categories.map((cat) => (
        <Link key={cat} to={`/books/${cat.toLowerCase()}`} className="category-btn">
          {cat}
        </Link>
      ))}
    </div>
  );
}
