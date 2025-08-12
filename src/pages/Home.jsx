import CategoryList from "../components/CategoryList";
import BookCard from "../components/BookCard";
import { useSelector } from "react-redux";

export default function Home() {
  const books = useSelector((state) => state.books);
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi"];

  return (
    <div>
      <h1>Welcome to the Online Library 📚</h1>
      <h2>Categories</h2>
      <CategoryList categories={categories} />
      <h2>Popular Books</h2>
      <div className="book-list">
        {books.slice(0, 3).map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
