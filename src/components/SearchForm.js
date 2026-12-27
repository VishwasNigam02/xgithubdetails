import { useState } from "react";

function SearchForm({ onSearch, isLoading }) {
  const [username, setUsername] = useState("");

  // A form submits on a button click and on Enter, so both start a search
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(username);
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="text"
        name="username"
        placeholder="e.g. torvalds, gaearon, octocat"
        aria-label="GitHub username"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck="false"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <button type="submit">{isLoading ? "Searching..." : "Search"}</button>
    </form>
  );
}

export default SearchForm;
