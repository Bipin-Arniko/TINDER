let allUsers = [];

// Load data on page load
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupEventListeners();
});

function loadData() {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            allUsers = data.users;
        })
        .catch(error => {
            console.error('Error loading data:', error);
            showError('Failed to load data');
        });
}

function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    // Search on button click
    searchBtn.addEventListener('click', performSearch);

    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Clear result when input is cleared
    searchInput.addEventListener('input', () => {
        if (searchInput.value === '') {
            hideResult();
        }
    });
}

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const personNumber = searchInput.value.trim();

    if (!personNumber) {
        showError('Please enter a person number');
        return;
    }

    const user = allUsers.find(u => u.personNumber === personNumber);

    if (user) {
        showSuccess(user);
    } else {
        showNotFound();
    }
}

function showSuccess(user) {
    document.getElementById('personNumber').textContent = user.personNumber;
    document.getElementById('countryName').textContent = user.country;
    document.getElementById('countryCode').textContent = user.countryCode;

    document.getElementById('found').classList.remove('hidden');
    document.getElementById('notFound').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');
}

function showNotFound() {
    document.getElementById('found').classList.add('hidden');
    document.getElementById('notFound').classList.remove('hidden');
    document.getElementById('result').classList.remove('hidden');
}

function hideResult() {
    document.getElementById('result').classList.add('hidden');
}

function showError(message) {
    // You can enhance this to show error messages
    console.error(message);
}
