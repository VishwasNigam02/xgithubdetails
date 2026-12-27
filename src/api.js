const API_URL = "https://api.github.com/users";

// Messages for the failures a user can understand or act on
const STATUS_MESSAGES = {
  403: "GitHub's hourly search limit was reached. Try again later.",
  404: "User not found.",
  429: "GitHub's hourly search limit was reached. Try again later.",
};

export async function fetchUser(username) {
  const response = await fetch(`${API_URL}/${encodeURIComponent(username)}`);
  // fetch only rejects on network failures, so check the HTTP status too
  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.userMessage = STATUS_MESSAGES[response.status];
    throw error;
  }
  return response.json();
}
