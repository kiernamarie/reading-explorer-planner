
import { useState, useEffect } from "react";
import { Link, Routes, Route, useParams, useSearchParams } from "react-router";
import "./styles.css";

function Home() {
  return (
    <>
      <h2>Welcome</h2>
      <p>Discover books and plan your next reading session.</p>
    </>
  );
}

function ExploreBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.creator.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/books.json`)
      .then((response) => response.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <>
      <h2>Explore Books</h2>

      <label htmlFor="search">Search books:</label>
      <input
        id="search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by title or author"
      />

      {filteredBooks.length === 0 && (
        <p>No books match your search.</p>
      )}

      {filteredBooks.map((book) => (
        <article key={book.id}>
          <h3>
            <Link to={`/books/${book.id}`}>
              {book.title}
            </Link>
          </h3>

          <p>Author: {book.creator}</p>
          <p>Category: {book.category}</p>
        </article>
      ))}
    </>
  );
}

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/books.json`)
      .then((response) => response.json())
      .then((data) => {
        setBook(data.find((item) => item.id === id));
      });
  }, [id]);

  if (!book) {
    return <p>Book unavailable.</p>;
  }

  return (
    <>
      <h2>{book.title}</h2>
      <p>Author: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Estimated reading time: {book.minutes} minutes</p>
      <p>{book.description}</p>

      <p>
        <Link to={`/planner?book=${book.id}`}>
          Plan a Reading Session
        </Link>
      </p>

      <Link to="/books">Back to Explore Books</Link>
    </>
  );
}

function ReadingPlanner() {
  const [books, setBooks] = useState([]);
 const [searchParams] = useSearchParams();
const [selectedBook, setSelectedBook] = useState(
  searchParams.get("book") || ""
);
  const [minutes, setMinutes] = useState("");
  const [readingPlan, setReadingPlan] = useState(() => {
  const savedPlan = localStorage.getItem("readingPlan");
  return savedPlan ? JSON.parse(savedPlan) : [];
});
useEffect(() => {
  localStorage.setItem("readingPlan", JSON.stringify(readingPlan));
}, [readingPlan]);
  function handleSubmit(event) {
  event.preventDefault();

  if (!selectedBook || Number(minutes) <= 0) {
    return;
  }

  setReadingPlan([
    ...readingPlan,
    {
      bookId: selectedBook,
      minutes: Number(minutes)
    }
  ]);

  setMinutes("");
}
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/books.json`)
      .then((response) => response.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <>
      <h2>My Reading Plan</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="book">Select a book:</label>

        <select
          id="book"
          required
          value={selectedBook}
          onChange={(event) => setSelectedBook(event.target.value)}
        >
          <option value="">Choose a book</option>

          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title}
            </option>
          ))}
        </select>

        <label htmlFor="minutes">Reading minutes:</label>

        <input
          id="minutes"
          type="number"
          required
          min="1"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
        />

        <button type="submit">Add to Reading Plan</button>
      </form>
      <h3>Planned Reading Sessions</h3>

{readingPlan.length === 0 && (
  <p>No reading sessions planned yet.</p>
)}

<ul>
  {readingPlan.map((session, index) => (
    <li key={index}>
      {books.find((book) => book.id === session.bookId)?.title}
      {" - "}
      {session.minutes} minutes
      <button
  type="button"
  onClick={() =>
    setReadingPlan(readingPlan.filter((_, i) => i !== index))
  }
>
  Remove
</button>
    </li>
  ))}
</ul>
<p>
  Total planned reading time:{" "}
  {readingPlan.reduce((total, session) => total + session.minutes, 0)}
  {" "}minutes
</p>
    </>
  );
}

export default function App() {
  return (
    <>
      <header>
        <h1>Reading Explorer and Planner</h1>

        <nav>
          <Link to="/">Home</Link>{" | "}
          <Link to="/books">Explore Books</Link>{" | "}
          <Link to="/planner">Reading Planner</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<ExploreBooks />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/planner" element={<ReadingPlanner />} />
        </Routes>
      </main>
    </>
  );
}
