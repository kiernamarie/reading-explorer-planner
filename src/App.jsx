import { useState, useEffect } from "react";
import {
  Link,
  Routes,
  Route,
  useParams,
  useSearchParams
} from "react-router";
import "./styles.css";

function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  function retry() {
    setLoading(true);
    setError("");
    setRetryCount((count) => count + 1);
  }

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/books.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load books.");
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Invalid book data.");
        }
        setBooks(data);
      })
      .catch(() => {
        setError("Unable to load books. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [retryCount]);

  return { books, loading, error, retry };
}

function Home() {
  return (
    <>
      <h2>Welcome</h2>

      <p>
        Discover books and plan your next reading session.
      </p>

      <p>
        Browse our book collection, explore different categories,
        and create your own reading plan.
      </p>

      <Link to="/books">Start Exploring Books</Link>
    </>
  );
}

function BookCard({ book }) {
  return (
    <article className="book-card">
      <h3>
        <Link to={`/books/${book.id}`}>
          {book.title}
        </Link>
      </h3>

      <p>Author: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Reading time: {book.minutes} minutes</p>
    </article>
  );
}

function ExploreBooks() {
  const { books, loading, error, retry } = useBooks();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const categories = [
    ...new Set(books.map((book) => book.category))
  ];

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.creator.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "" || book.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "az") {
    filteredBooks.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sort === "za") {
    filteredBooks.sort((a, b) =>
      b.title.localeCompare(a.title)
    );
  }

  if (loading) {
    return <p role="status">Loading books...</p>;
  }

  if (error) {
    return (
      <>
        <p role="alert">{error}</p>
        <button type="button" onClick={retry}>
          Retry
        </button>
      </>
    );
  }

  return (
    <>
      <h2>Explore Books</h2>

      <div className="filters">
        <label htmlFor="search">Search books:</label>

        <input
          id="search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title or author"
        />

        <label htmlFor="category">Category:</label>

        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="">All categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label htmlFor="sort">Sort books:</label>

        <select
          id="sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="">Default order</option>
          <option value="az">Title: A-Z</option>
          <option value="za">Title: Z-A</option>
        </select>
      </div>

      <p role="status">
        {filteredBooks.length} books found
      </p>

      {filteredBooks.length === 0 && (
        <p>No books match your search.</p>
      )}

      <div className="book-grid">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

function BookDetails() {
  const { id } = useParams();
  const { books, loading, error, retry } = useBooks();

  const book = books.find((item) => item.id === id);

  if (loading) {
    return <p role="status">Loading book details...</p>;
  }

  if (error) {
    return (
      <>
        <p role="alert">{error}</p>
        <button type="button" onClick={retry}>
          Retry
        </button>
      </>
    );
  }

  if (!book) {
    return (
      <>
        <h2>Book unavailable</h2>
        <p>The requested book could not be found.</p>
        <Link to="/books">Back to Explore Books</Link>
      </>
    );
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
  const { books, loading, error, retry } = useBooks();
  const [searchParams] = useSearchParams();

  const [selectedBook, setSelectedBook] = useState(
    searchParams.get("book") || ""
  );

  const [minutes, setMinutes] = useState("");
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");

  const [readingPlan, setReadingPlan] = useState(() => {
    try {
      const savedPlan = localStorage.getItem("readingPlan");
      const parsedPlan = savedPlan ? JSON.parse(savedPlan) : [];

      return Array.isArray(parsedPlan) ? parsedPlan : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    setSelectedBook(searchParams.get("book") || "");
  }, [searchParams]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "readingPlan",
        JSON.stringify(readingPlan)
      );
    } catch {
      setMessage("Your reading plan could not be saved to this browser.");
    }
  }, [readingPlan]);

  function handleSubmit(event) {
    event.preventDefault();

    setFormError("");
    setMessage("");

    const readingMinutes = Number(minutes);

    if (!books.some((book) => book.id === selectedBook)) {
      setFormError("Please select a book.");
      return;
    }

    if (
      !Number.isInteger(readingMinutes) ||
      readingMinutes <= 0
    ) {
      setFormError(
        "Please enter a positive whole number of minutes."
      );
      return;
    }

    setReadingPlan((previousPlan) => [
      ...previousPlan,
      {
        bookId: selectedBook,
        minutes: readingMinutes
      }
    ]);

    setMinutes("");
    setMessage("Reading session added successfully.");
  }

  function removeSession(index) {
    setReadingPlan((previousPlan) =>
      previousPlan.filter((_, i) => i !== index)
    );

    setMessage("Reading session removed.");
  }

  const totalMinutes = readingPlan.reduce(
    (total, session) => total + session.minutes,
    0
  );

  if (loading) {
    return <p role="status">Loading reading planner...</p>;
  }

  if (error) {
    return (
      <>
        <p role="alert">{error}</p>
        <button type="button" onClick={retry}>
          Retry
        </button>
      </>
    );
  }

  return (
    <>
      <h2>My Reading Plan</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="book">Select a book:</label>

        <select
          id="book"
          required
          value={selectedBook}
          onChange={(event) =>
            setSelectedBook(event.target.value)
          }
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
          step="1"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
        />

        <button type="submit">
          Add to Reading Plan
        </button>
      </form>

      {formError && (
        <p role="alert">{formError}</p>
      )}

      {message && (
        <p role="status">{message}</p>
      )}

      <h3>Planned Reading Sessions</h3>

      {readingPlan.length === 0 && (
        <p>No reading sessions planned yet.</p>
      )}

      <ul className="reading-list">
        {readingPlan.map((session, index) => (
          <li key={index}>
            {books.find(
              (book) => book.id === session.bookId
            )?.title || "Unavailable book"}

            {" - "}
            {session.minutes} minutes

            <button
              type="button"
              onClick={() => removeSession(index)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p>
        <strong>
          Total planned reading time: {totalMinutes} minutes
        </strong>
      </p>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h2>Page not found</h2>
      <p>The requested page does not exist.</p>
      <Link to="/">Return to Home</Link>
    </>
  );
}

export default function App() {
  return (
    <>
      <header>
        <h1>Reading Explorer and Planner</h1>

        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>{" | "}
          <Link to="/books">Explore Books</Link>{" | "}
          <Link to="/planner">Reading Planner</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/books"
            element={<ExploreBooks />}
          />

          <Route
            path="/books/:id"
            element={<BookDetails />}
          />

          <Route
            path="/planner"
            element={<ReadingPlanner />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer>
        <p>Reading Explorer and Planner | CS 300 Capstone</p>
      </footer>
    </>
  );
}