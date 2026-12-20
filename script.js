
// DENACH HUB - JavaScript

// Переключение страниц
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active-page');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add('active-page');
    }

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Обработка меню
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

// Часы
function updateClock() {
    const now = new Date();

    document.getElementById('clock').textContent =
        now.toLocaleTimeString('ru-RU');
}

updateClock();
setInterval(updateClock, 1000);

// Поиск игр
const searchInput = document.getElementById('gameSearch');
const gameCards = document.querySelectorAll('#catalog .game-card');
const noResults = document.getElementById('noResults');

searchInput.addEventListener('input', () => {
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleGames = 0;

    gameCards.forEach(card => {
        const gameName = card.dataset.name.toLowerCase();

        if (gameName.includes(searchValue)) {
            card.style.display = '';
            visibleGames++;
        } else {
            card.style.display = 'none';
        }
    });

    noResults.hidden = visibleGames !== 0;
});

console.log('DENACH HUB успешно запущен!');
