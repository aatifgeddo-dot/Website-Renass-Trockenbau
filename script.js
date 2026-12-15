/ Renass Trockenbau project data (matching data/analyze_projekts.py)
const projects = [
  { month: "Jan", area_m2: 320, cost_eur: 14500 },
  { month: "Feb", area_m2: 480, cost_eur: 21600 },
  { month: "Mar", area_m2: 410, cost_eur: 18450 },
  { month: "Apr", area_m2: 650, cost_eur: 29250 }
];

// Calculate totals and render project statistics
function renderProjectStats() {
  const container = document.getElementById("renass-stats-container");
  if (!container) return;

  const totalArea = projects.reduce((sum, p) => sum + p.area_m2, 0);
  const totalRevenue = projects.reduce((sum, p) => sum + p.cost_eur, 0);

  let rowsHTML = "";
  projects.forEach(p => {
    rowsHTML += `
      <tr>
        <td>${p.month}</td>
        <td>${p.area_m2} m²</td>
        <td>${p.cost_eur.toLocaleString("de-DE")} €</td>
      </tr>
    `;
  });

  container.innerHTML = `
    <div class="stats-summary" style="margin-bottom: 15px;">
      <p><strong>Total Completed Area:</strong> ${totalArea} m²</p>
      <p><strong>Total Project Revenue:</strong> ${totalRevenue.toLocaleString("de-DE")} EUR</p>
    </div>

    <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%; text-align: left;">
      <thead>
        <tr style="background-color: #f4f4f4;">
          <th>Month</th>
          <th>Area (m²)</th>
          <th>Revenue (EUR)</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHTML}
      </tbody>
    </table>
  `;
}

document.addEventListener("DOMContentLoaded", renderProjectStats);

