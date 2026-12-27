# GitHub User Finder

A React app that looks up a GitHub username and shows the person's public profile.

**Live demo:** https://xgithubdetails-tau.vercel.app

## Features

- Search with the **Search** button or the Enter key.
- Shows the avatar, name, username, repository and follower counts, location, company, website and a link to the GitHub profile. Details that a person hasn't filled in are left out.
- Shows a clear message when the search is empty, the user doesn't exist, or the request fails.
- Works on phones and can be used with only a keyboard.

GitHub allows 60 searches an hour from one network without signing in. After that, the app asks you to try again later.

## Built with

- React 18 (function components with hooks)
- Create React App
- Plain CSS
- [GitHub REST API](https://docs.github.com/en/rest/users/users)

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xgithubdetails.git
cd xgithubdetails
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` checks the input, runs the search, and keeps the user, error and loading state.
- `src/api.js` calls `https://api.github.com/users/{username}` and turns failed responses into messages.
- `src/components/SearchForm.js` shows the input and button.
- `src/components/UserProfile.js` shows the profile.
