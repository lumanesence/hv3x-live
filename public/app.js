async function loadData() {
  const resultsContainer = document.getElementById("results");

  resultsContainer.innerHTML = "loading brainrot bus telemetry...";

  try {
    const response = await fetch("/api/check");
    const data = await response.json();

    resultsContainer.innerHTML = "";

    data.results.forEach((routeData) => {
      const card = document.createElement("div");
      card.className = "card";

      const activeText = routeData.found
        ? `yes 🟢 ${routeData.vehicles.join(", ")} currently detected`
        : "no hv3xx buses detected 🔴";

      card.innerHTML = `
        <div class="route">route ${routeData.route}</div>
        <div class="status ${routeData.found ? "yes" : "no"}">
          ${activeText}
        </div>
      `;

      resultsContainer.appendChild(card);
    });
  } catch (err) {
    resultsContainer.innerHTML = "lvf exploded into the digital void 💀";
  }
}

loadData();

document.getElementById("refreshBtn").addEventListener("click", loadData);

setInterval(loadData, 30000);