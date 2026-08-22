const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const user = tg.initDataUnsafe?.user;

if (user) {
    const name = user.first_name || "Житель";

    document.getElementById("welcome-title").textContent =
        `Привет, ${name}!`;
}

function showHome() {
    console.log("Главная");
}

function openMap() {
    tg.showAlert("🗺 Карта будет подключена следующим этапом.");
}

function openPlaces() {
    tg.showAlert("📍 Поиск мест будет подключён следующим этапом.");
}

function openProfile() {
    tg.showAlert("🏆 Профиль будет подключён следующим этапом.");
}

function reportProblem() {
    tg.showAlert("🚧 Форма обращения будет подключена следующим этапом.");
}