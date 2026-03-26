const form = document.getElementById("tripForm");
const error = document.getElementById("error");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const destination = document.getElementById("destination").value.trim();
    const date = document.getElementById("date").value;
    const budget = document.getElementById("budget").value;

    error.textContent = "";

    // VALIDATION
    if (destination === "" || date === "" || budget === "") {
        error.textContent = "All fields are required!";
        return;
    }

    // WEATHER (Fetch API)
    getWeather(destination);

    // BUDGET (Promise)
    calculateBudget(budget);

    // SUGGESTIONS (setTimeout)
    showSuggestions(destination);
});


// 🌦️ WEATHER FUNCTION
function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=b005acb09b2d387ee82d4c99dde7db84&units=metric`)
        .then(res => res.json())
        .then(data => {
            console.log(data); // DEBUG

            if (data.cod != 200) {
                document.getElementById("weather").textContent = data.message;
                return;
            }

            document.getElementById("weather").textContent =
                `${data.name}: ${data.main.temp}°C, ${data.weather[0].description}`;
        })
        .catch(() => {
            document.getElementById("weather").textContent = "Error fetching weather!";
        });
}

// 💰 BUDGET (Promise)
function calculateBudget(budget) {
    new Promise((resolve) => {
        setTimeout(() => {
            const stay = budget * 0.4;
            const food = budget * 0.3;
            const travel = budget * 0.3;

            resolve({ stay, food, travel });
        }, 1000);
    }).then(data => {
        document.getElementById("budgetResult").textContent =
            `Stay: ₹${data.stay}, Food: ₹${data.food}, Travel: ₹${data.travel}`;
    });
}


// 🧳 SUGGESTIONS
function showSuggestions(place) {
    const div = document.getElementById("suggestions");
    div.textContent = "Loading suggestions...";

    setTimeout(() => {
        div.innerHTML = `
            <p>✔ Visit top places in ${place}</p>
            <p>✔ Try local food 🍲</p>
            <p>✔ Check weather before travel 🌦️</p>
        `;
    }, 1500);
}