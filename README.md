# GitHub Profile Finder

A clean, modern, and professional web application that allows users to search for any GitHub username and instantly view their public profile information. This project is built using native web technologies and makes use of the GitHub API.

## Features

- **Profile Search**: Instant retrieval of user profile data including avatar, bio, location, and key statistics (followers, following, public repositories).
- **Repositories Grid**: Displays the user's latest 6 public repositories inside a responsive grid, highlighting language, stars, and forks.
- **Dark/Light Mode**: Developer-focused native dark mode UI, with a toggle for light mode.
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop devices.
- **Error Handling**: Graceful error handling for empty searches or non-existent usernames.
- **Loading States**: Visual feedback with animated spinner during API requests.

## Technologies Used

- **Frontend**: HTML5, CSS3 (Vanilla, CSS Variables, Flexbox/Grid), JavaScript (Vanilla JS/ES6+)
- **API**: GitHub REST API
- **Icons & Fonts**: FontAwesome (Icons), Google Fonts (Inter)

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder.
3. Simply double-click on `index.html` to open it in your browser, or use a local development server like VS Code's "Live Server" extension for a better experience.

## GitHub API Used

This project relies on the GitHub public API endpoints:
- User Profile Data: `https://api.github.com/users/{username}`
- User Repositories: `https://api.github.com/users/{username}/repos?sort=created&per_page=6`


