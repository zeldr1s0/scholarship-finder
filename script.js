const SERPER_API_KEY = "fa08df03cf92f14c3a70a368c43f1455fbc46c78";

function normalizeGrade(grade, scale) {
  if (!grade || grade <= 0) return null;
  if (scale === "20") return Math.min(100, (grade / 20) * 100);
  if (scale === "4") return Math.min(100, (grade / 4) * 100);
  if (scale === "5") return Math.min(100, (grade / 5) * 100);
  return Math.min(100, grade);
}

async function runLiveSearch(nicheMode = false) {
  const regionText = document.getElementById("userRegion").value;
  const level = document.getElementById("levelFilter").value;
  const scale = document.getElementById("gradeScale").value;
  const rawGrade = parseFloat(document.getElementById("userGrade").value);
  const field = document.getElementById("fieldInput").value.trim();
  const activity = document.getElementById("activityFilter").value;

  const percentGrade = normalizeGrade(rawGrade, scale);
  const hint = document.getElementById("normalizedInfo");
  const resultsDiv = document.getElementById("results");

  if (SERPER_API_KEY === "fa08df03cf92f14c3a70a368c43f1455fbc46c78" || !SERPER_API_KEY) {
    resultsDiv.innerHTML = "<p><strong>Missing API Key:</strong> Open <code>script.js</code> and paste your Serper API key on line 1.</p>";
    return;
  }

  hint.textContent = percentGrade
    ? `Grade converted: ~${percentGrade.toFixed(1)}% — Searching live scholarships...`
    : "Searching live scholarships for your profile...";

  const levelTerm = level === "all" ? "university" : level;
  const activityTerm = activity !== "none" ? activity : "";
  const fieldTerm = field || "international students";

  const query = nicheMode
    ? `site:.edu OR site:.org "${fieldTerm}" "${levelTerm}" scholarship "${regionText}" ${activityTerm} 2027`
    : `fully funded scholarship "${fieldTerm}" "${levelTerm}" "${regionText}" ${activityTerm} apply 2027`;

  resultsDiv.innerHTML = "<p>Scanning the live web for matching scholarships...</p>";

  try {
    const response = await fetch("https://serper.dev", {
      method: "POST",
      headers: {
        "X-API-KEY": SERPER_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ q: query, num: 15 })
    });

    const data = await response.json();
    const results = data.organic || [];

    if (!results.length) {
      resultsDiv.innerHTML = "<p>No live results found. Try a broader keyword or switch search modes.</p>";
      return;
    }

    resultsDiv.innerHTML = results.map(item => `
      <div class="card">
        <div>
          <div class="badges">
            <span class="badge">${nicheMode ? "Hidden / Niche Grant" : "Live Match"}</span>
            <span class="score">${percentGrade ? `~${percentGrade.toFixed(0)}% Grade` : "Profile Match"}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.snippet || "Click below to check full eligibility requirements and deadlines."}</p>
        </div>
        <a class="btn primary" href="${item.link}" target="_blank" style="margin-top:1rem;">Open Scholarship Page</a>
      </div>
    `).join("");

  } catch (err) {
    resultsDiv.innerHTML = "<p>Connection error. Check your internet connection or verify your Serper API key.</p>";
  }
}

document.getElementById("matchBtn").addEventListener("click", () => runLiveSearch(false));
document.getElementById("nicheBtn").addEventListener("click", () => runLiveSearch(true));
