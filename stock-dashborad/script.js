const API_KEY = "YOCF0RHBFL2VFYD6"; 
let chart;

async function getStock() {
  const symbol = document.getElementById("ticker").value.toUpperCase();
  if (!symbol) return;

  const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data["Time Series (Daily)"]) {
    const daily = data["Time Series (Daily)"];
    const dates = Object.keys(daily).slice(0, 7).reverse();
    const prices = dates.map(d => daily[d]["4. close"]);

    document.getElementById("stock-info").innerHTML =
      `<h3>${symbol}</h3><p>Latest Price: $${prices[prices.length - 1]}</p>`;

    // Chart
    if (chart) chart.destroy();
    const ctx = document.getElementById("chart").getContext("2d");
    chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: dates,
        datasets: [{ label: `${symbol} Price`, data: prices, borderColor: "blue" }]
      }
    });

    addToWatchlist(symbol);
  } else {
    document.getElementById("stock-info").innerHTML = `<p>Invalid ticker</p>`;
  }
}

function addToWatchlist(symbol) {
  let list = JSON.parse(localStorage.getItem("watchlist")) || [];
  if (!list.includes(symbol)) list.push(symbol);
  localStorage.setItem("watchlist", JSON.stringify(list));
  renderWatchlist();
}

function renderWatchlist() {
  const list = JSON.parse(localStorage.getItem("watchlist")) || [];
  document.getElementById("watchlist").innerHTML = list.map(s => `<li>${s}</li>`).join("");
}

renderWatchlist();
