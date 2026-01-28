// Sample 2024 vs 2025 data
const data = [
  {
    sector: "Banking",
    return2024: 24,
    return2025: 26,
    companies: [
      { name: "UBL", return2024: 26, return2025: 28 },
      { name: "MCB", return2024: 23, return2025: 25 },
      { name: "HBL", return2024: 21, return2025: 24 }
    ]
  },
  {
    sector: "Oil Gas",
    return2024: 18,
    return2025: 20,
    companies: [
      { name: "OGDC", return2024: 17, return2025: 22 },
      { name: "PPL", return2024: 16, return2025: 19 },
      { name: "POL", return2024: 15, return2025: 18 }
    ]
  },
  {
    sector: "Cement",
    return2024: 15,
    return2025: 18,
    companies: [
      { name: "LUCK", return2024: 17, return2025: 20 },
      { name: "DGKC", return2024: 14, return2025: 17 }
    ]
  },
  {
    sector: "Fertilizer",
    return2024: 16,
    return2025: 17,
    companies: [
      { name: "FFC", return2024: 16, return2025: 18 }
    ]
  }
];

// Render dashboard
function renderSectors(data) {
  const container = document.getElementById('sectors');
  container.innerHTML = '';

  data.forEach(sector => {
    const sectorDiv = document.createElement('div');
    sectorDiv.className = `sector ${sector.sector.toLowerCase().replace(/ /g,'')}`;

    let sectorArrow = sector.return2025 > sector.return2024 ? '🔺' :
                      sector.return2025 < sector.return2024 ? '🔻' : '➖';

    sectorDiv.innerHTML = `<div class="sector-name">
      ${sector.sector} — 2024: ${sector.return2024}% | 2025: ${sector.return2025}% ${sectorArrow}
    </div>`;

    sector.companies.forEach(c => {
      let arrow = c.return2025 > c.return2024 ? '🔺' :
                  c.return2025 < c.return2024 ? '🔻' : '➖';

      const comp = document.createElement('div');
      comp.className = 'company';
      comp.innerHTML = `${c.name} — 2024: ${c.return2024}% | 2025: ${c.return2025}% ${arrow}`;
      sectorDiv.appendChild(comp);
    });

    container.appendChild(sectorDiv);
  });
}

// Download as image
function downloadImage() {
  html2canvas(document.getElementById('sectors')).then(canvas => {
    const link = document.createElement('a');
    link.download = 'KSE_2024_2025_comparison.png';
    link.href = canvas.toDataURL();
    link.click();
  });
}

document.getElementById('downloadBtn').addEventListener('click', downloadImage);

// Initial render
renderSectors(data);