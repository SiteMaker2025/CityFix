const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const user = tg.initDataUnsafe?.user;

// Адрес нашего API.
// Пока API работает только на твоём компьютере,
// поэтому здесь оставляем localhost для теста.
const API_URL = "http://127.0.0.1:8000";


async function loadProfile() {
    if (!user) {
        console.log("Telegram user не найден");
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/profile/${user.id}`
        );

        if (!response.ok) {
            throw new Error("Ошибка API");
        }

        const profile = await response.json();

        document.getElementById("user-level").textContent =
            profile.level;

        document.getElementById("problems-count").textContent =
            profile.problems_count;

        console.log("Профиль:", profile);

    } catch (error) {
        console.error("Не удалось загрузить профиль:", error);
    }
}


function showHome() {
    console.log("Главная");
}


function openMap() {
    tg.showAlert(
        "🗺 Карта будет подключена следующим этапом."
    );
}


function openPlaces() {
    tg.showAlert(
        "📍 Поиск мест будет подключён следующим этапом."
    );
}


function openProfile() {
    tg.showAlert(
        "🏆 Профиль уже подключён к базе."
    );
}


function reportProblem() {
    tg.showAlert(
        "🚧 Форма обращения будет подключена следующим этапом."
    );
}


loadProfile();
