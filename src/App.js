import { useState } from "react";
import SearchForm from "./components/SearchForm";
import UserProfile from "./components/UserProfile";
import { fetchUser } from "./api";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (input) => {
    // Ignore extra clicks while a search is running
    if (isLoading) return;

    setUser(null);
    setError("");

    const username = input.trim();
    if (!username) {
      setError("Please enter a GitHub username.");
      return;
    }

    setIsLoading(true);
    try {
      setUser(await fetchUser(username));
    } catch (err) {
      console.error("Error fetching user: ", err);
      setError(err.userMessage || "Could not load this user. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="card">
      <h1>GitHub User Finder</h1>
      <p className="subtitle">Search a GitHub username to see profile details.</p>
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div aria-live="polite">
        {user && <UserProfile user={user} />}
        {!user && !error && !isLoading && (
          <p className="empty">No user yet. Try searching for "octocat".</p>
        )}
      </div>
    </main>
  );
}

export default App;
