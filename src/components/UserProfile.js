// People often type their website without "https://", which would break the link
const toWebUrl = (url) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);

function UserProfile({ user }) {
  const stats = [
    { label: "Repos", value: user.public_repos },
    { label: "Followers", value: user.followers },
    { label: "Following", value: user.following },
  ];

  return (
    <section className="profile" aria-label="Profile details">
      <img src={user.avatar_url} alt={`${user.login}'s avatar`} />
      <div className="details">
        <h2>
          {user.name || user.login} <span className="login">@{user.login}</span>
        </h2>
        <ul className="stats">
          {stats.map(({ label, value }) => (
            <li key={label}>
              <strong>{value}</strong> <span>{label}</span>
            </li>
          ))}
        </ul>
        <ul className="links">
          {user.location && (
            <li>
              <span aria-hidden="true">📍</span> <span>{user.location}</span>
            </li>
          )}
          {user.company && (
            <li>
              <span aria-hidden="true">🏢</span> <span>{user.company}</span>
            </li>
          )}
          {user.blog && (
            <li>
              <span aria-hidden="true">🔗</span>{" "}
              <a href={toWebUrl(user.blog)} target="_blank" rel="noreferrer">
                {user.blog}
              </a>
            </li>
          )}
          <li>
            <span aria-hidden="true">🐙</span>{" "}
            <a href={user.html_url} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default UserProfile;
