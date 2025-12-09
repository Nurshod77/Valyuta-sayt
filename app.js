const ratesBox = document.getElementById("rates");
const baseCurrency = document.getElementById("baseCurrency");
const search = document.getElementById("search");
const themeToggle = document.getElementById("themeToggle");

const convertAmount = document.getElementById("convertAmount");
const convertTo = document.getElementById("convertTo");
const convertBtn = document.getElementById("convertBtn");
const convertResult = document.getElementById("convertResult");

let latestRates = {};
let currentBase = "UZS";

// Dark/Light Mode
themeToggle.onclick = () => {
    document.body.classList.toggle("light");
    themeToggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
};

// Load rates
async function loadRates(currency) {
    currentBase = currency;

    ratesBox.innerHTML = `<div class="card">Yuklanmoqda...</div>`;

    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`);
    const data = await res.json();
    latestRates = data.rates;

    renderRates();
    loadChart();
}

// Render rate cards
function renderRates() {
    const q = search.value.toUpperCase();

    ratesBox.innerHTML = "";

    Object.keys(latestRates)
        .filter(code => code.includes(q))
        .slice(0, 20)
        .forEach(code => {
            if (code !== currentBase) {
                ratesBox.innerHTML += `
                    <div class="card">
                        1 ${currentBase} = <b>${latestRates[code]}</b> ${code}
                    </div>
                `;
            }
        });
}

// Converter
convertBtn.onclick = () => {
    const amount = Number(convertAmount.value);
    const to = convertTo.value;

    if (!amount) {
        convertResult.textContent = "Natija: Miqdor kiriting!";
        return;
    }

    const rate = latestRates[to];
    const result = amount * rate;

    convertResult.textContent = `Natija: ${result.toFixed(2)} ${to}`;
};

// Search filter
search.oninput = () => renderRates();

// 7 kunlik chart (Fake data: API bermaydi)
let chart;
function loadChart() {
    const ctx = document.getElementById("rateChart").getContext("2d");

    const data = [
        latestRates["USD"] * 0.98,
        latestRates["USD"] * 0.99,
        latestRates["USD"],
        latestRates["USD"] * 1.01,
        latestRates["USD"] * 1.02,
        latestRates["USD"] * 1.01,
        latestRates["USD"],
    ];

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["6 kun oldin", "5 kun oldin", "4 kun oldin", "3 kun oldin", "2 kun oldin", "Kecha", "Bugun"],
            datasets: [{
                label: `1 ${currentBase} → USD`,
                data,
                borderWidth: 2,
                tension: 0.4
            }]
        }
    });
}

// Select change
baseCurrency.onchange = () => loadRates(baseCurrency.value);

// Initial load
loadRates("UZS");
