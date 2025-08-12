import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BookDetails() {
  const { id } = useParams();
  const book = useSelector((state) => state.books.find((b) => b.id === Number(id)));

  if (!book) return <h2>Book not found</h2>;

  return (
    <div>
      <h1>{book.title}</h1>
      <p><b>Author:</b> {book.author}</p>
      <p>{book.description}</p>
      <p><b>Rating:</b> {book.rating}</p>
      <Link to="/books">Back to Browse</Link>
    </div>
  );
}
