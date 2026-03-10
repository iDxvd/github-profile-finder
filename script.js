const APIURL = 'https://api.github.com/users/';

const form = document.getElementById('form');
const search = document.getElementById('search');
const mainContent = document.getElementById('main-content');
const messageContainer = document.getElementById('message-container');
const loading = document.getElementById('loading');

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;
const themeIcon = themeToggle.querySelector('i');

// Check saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
root.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// User submission
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = search.value.trim();

    if (user) {
        getUser(user);
        search.value = '';
    } else {
        showMessage('Please enter a GitHub username.', 'error');
        mainContent.classList.add('hidden');
    }
});

async function getUser(username) {
    try {
        showLoading();
        // Fetch user data
        const res = await fetch(APIURL + username);
        
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error('User not found. Please check the username and try again.');
            } else {
                throw new Error('An error occurred. Please try again later.');
            }
        }

        const data = await res.json();
        renderUserProfile(data);
        
        // Fetch repositories
        getRepos(username);
    } catch (err) {
        hideLoading();
        showMessage(err.message, 'error');
        mainContent.classList.add('hidden');
    }
}

async function getRepos(username) {
    try {
        // Fetch latest 6 repositories, sorted by created
        const res = await fetch(APIURL + username + '/repos?sort=created&per_page=6');
        if (!res.ok) throw new Error('Could not fetch repositories');
        
        const data = await res.json();
        renderRepos(data);
        hideLoading();
        mainContent.classList.remove('hidden');
        hideMessage();
    } catch (err) {
        hideLoading();
        showMessage(err.message, 'error');
    }
}

function showLoading() {
    loading.classList.remove('hidden');
    mainContent.classList.add('hidden');
    hideMessage();
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showMessage(msg, type = 'info') {
    messageContainer.textContent = msg;
    messageContainer.className = `message-container ${type}`;
    messageContainer.classList.remove('hidden');
}

function hideMessage() {
    messageContainer.classList.add('hidden');
}

function renderUserProfile(user) {
    // Basic Info
    document.getElementById('avatar').src = user.avatar_url;
    document.getElementById('name').textContent = user.name || user.login;
    
    const usernameEl = document.getElementById('username');
    usernameEl.textContent = `@${user.login}`;
    usernameEl.href = user.html_url;

    // Format date
    const date = new Date(user.created_at);
    document.getElementById('joined').textContent = `Joined ${date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })}`;

    // Bio
    const bioEl = document.getElementById('bio');
    if (user.bio) {
        bioEl.textContent = user.bio;
        bioEl.style.display = 'block';
    } else {
        bioEl.style.display = 'none';
    }

    // Stats
    document.getElementById('repos').textContent = user.public_repos;
    document.getElementById('followers').textContent = user.followers;
    document.getElementById('following').textContent = user.following;
    document.getElementById('repo-count').textContent = user.public_repos;

    // Location
    const locContainer = document.getElementById('location-container');
    if (user.location) {
        document.getElementById('location').textContent = user.location;
        locContainer.style.display = 'flex';
    } else {
        locContainer.style.display = 'none';
    }
}

function renderRepos(repos) {
    const reposGrid = document.getElementById('repos-grid');
    reposGrid.innerHTML = ''; // Clear previous

    if (repos.length === 0) {
        reposGrid.innerHTML = '<p style="color: var(--text-secondary); grid-column: 1 / -1;">No public repositories found.</p>';
        return;
    }

    repos.forEach(repo => {
        const repoEl = document.createElement('a');
        repoEl.classList.add('repo-card');
        repoEl.href = repo.html_url;
        repoEl.target = '_blank';
        repoEl.rel = 'noopener noreferrer';

        // Language colors mapping (basic)
        const langColors = {
            JavaScript: '#f1e05a',
            TypeScript: '#3178c6',
            HTML: '#e34c26',
            CSS: '#563d7c',
            Python: '#3572A5',
            Java: '#b07219',
            C: '#555555',
            'C++': '#f34b7d',
            'C#': '#178600',
            PHP: '#4F5D95',
            Ruby: '#701516',
            Go: '#00ADD8',
            Rust: '#dea584'
        };

        const langColor = repo.language ? (langColors[repo.language] || '#8b949e') : 'transparent';
        
        const langHtml = repo.language ? `
            <div class="repo-meta-item">
                <span class="lang-dot" style="background-color: ${langColor};"></span>
                <span>${repo.language}</span>
            </div>
        ` : '';

        repoEl.innerHTML = `
            <h4 class="repo-name">${repo.name}</h4>
            <p class="repo-desc">${repo.description || 'No description available'}</p>
            <div class="repo-meta">
                ${langHtml}
                <div class="repo-meta-item">
                    <i class="far fa-star"></i>
                    <span>${repo.stargazers_count}</span>
                </div>
                <div class="repo-meta-item">
                    <i class="fas fa-code-branch"></i>
                    <span>${repo.forks_count}</span>
                </div>
            </div>
        `;

        reposGrid.appendChild(repoEl);
    });
}
