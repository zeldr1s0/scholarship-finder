const scholarships = [
  {
    name: "Global UGRAD Exchange Program",
    level: "Exchange",
    region: "USA",
    fields: "All fields, leadership, community service",
    funding: "Fully Funded",
    link: "https://worldlearning.org"
  },
  {
    name: "Erasmus+ International Credit Mobility",
    level: "Bachelor",
    region: "Europe",
    fields: "All university majors, exchange semesters",
    funding: "Monthly Stipend + Travel",
    link: "https://europa.eu"
  },
  {
    name: "DAAD Scholarships for Development-Related Courses",
    level: "Master",
    region: "Europe",
    fields: "Engineering, Public Health, Economics, Sciences",
    funding: "Fully Funded (Germany)",
    link: "https://daad.de"
  },
  {
    name: "MEXT Japanese Government Scholarship",
    level: "Bachelor",
    region: "Asia",
    fields: "Sciences, Humanities, Health, Engineering",
    funding: "Fully Funded (Japan)",
    link: "https://studyinjapan.go.jp"
  }
];

const resultsDiv = document.getElementById("results");
const levelFilter = document.getElementById("levelFilter");
const regionFilter = document.getElementById("regionFilter");
const searchInput = document.getElementById("searchInput");

function render() {
  const level = levelFilter.value;
  const region = regionFilter.value;
  const query = searchInput.value.toLowerCase();

  const filtered = scholarships.filter(s => {
    const matchLevel = level === "all" || s.level === level;
    const matchRegion = region === "all" || s.region === region;
    const matchQuery = s.name.toLowerCase().includes(query) || s.fields.toLowerCase().includes(query);
    return matchLevel && matchRegion && matchQuery;
  });

  resultsDiv.innerHTML = filtered.length
    ? filtered.map(s => `
        <div class="card">
          <div>
            <span class="badge">${s.level}</span>
            <span class="badge">${s.region}</span>
            <h3>${s.name}</h3>
            <p><strong>Fields:</strong> ${s.fields}</p>
            <p><strong>Coverage:</strong> ${s.funding}</p>
          </div>
          <a class="btn" href="${s.link}" target="_blank">Official Website</a>
        </div>
      `).join("")
    : "<p>No matching scholarships found. Try adjusting your filters.</p>";
}

levelFilter.addEventListener("change", render);
regionFilter.addEventListener("change", render);
searchInput.addEventListener("input", render);
render();

