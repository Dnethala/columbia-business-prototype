const programs = [
  {
    id: 1,
    name: "Accounting, B.S.",
    subtitle: "Financial Reporting, Auditing & Tax",
    category: "Business",
    image: "images/accounting.jpg",
    imageAlt: "Financial statements and accounting workspace",
    description: "Learn accounting, finance, and business operations to prepare for work in corporate accounting, auditing, or tax.",
    concentrations: ["Financial Reporting", "Auditing", "Taxation"],
    studyTopics: ["Financial Statements", "Tax Prep Basics"],
    link: "https://www.columbiasc.edu/academics/undergraduate/accounting"
  },
  {
    id: 2,
    name: "Business Administration, B.A. or B.S.",
    subtitle: "Leadership, Strategy & Analytics",
    category: "Business",
    image: "images/business.jpg",
    imageAlt: "Business strategy meeting table and planning materials",
    description: "Study management, strategy, marketing, and business decision-making across a range of organizations.",
    concentrations: ["Global Strategic Leadership", "Business Analytics", "Sports Management"],
    studyTopics: ["Marketing Campaigns", "Team Leadership"],
    link: "https://www.columbiasc.edu/academics/undergraduate/business-administration-global-strategic-leadership"
  },
  {
    id: 3,
    name: "Computer Information Systems, B.S.",
    subtitle: "Software, Systems & Cyber Security",
    category: "Technology",
    image: "images/cis.jpg",
    imageAlt: "Computer screen displaying software code and network tools",
    description: "Build hands-on skills in software development, information systems, and network security.",
    concentrations: ["Cyber Security", "Information Systems"],
    studyTopics: ["Web & App Basics", "Network Defense"],
    link: "https://www.columbiasc.edu/academics/undergraduate/computer-information-systems"
  },
  {
    id: 4,
    name: "Communication, B.A.",
    subtitle: "Strategic Messaging, Media & Leadership",
    category: "Communication",
    image: "images/communication.jpg",
    imageAlt: "Media production and strategic communication equipment",
    description: "Practice writing, public speaking, media strategy, and organizational communication for business and community roles.",
    concentrations: ["Strategic Communication", "Digital Media"],
    studyTopics: ["Brand Messaging", "Public Speaking"],
    link: "https://www.columbiasc.edu/business-leadership-and-communication"
  }
];

const programGrid = document.getElementById("program-grid");
const searchInput = document.getElementById("program-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResultsMsg = document.getElementById("no-results");
const controlsBar = document.querySelector(".controls-bar");

let currentCategory = "all";

let resultsCounter = document.getElementById("results-counter");
let clearSearchBtn = document.getElementById("clear-search-btn");

if (controlsBar && searchInput) {
  if (!clearSearchBtn && searchInput.parentElement) {
    searchInput.parentElement.style.position = "relative";
    clearSearchBtn = document.createElement("button");
    clearSearchBtn.type = "button";
    clearSearchBtn.id = "clear-search-btn";
    clearSearchBtn.textContent = "Clear";
    clearSearchBtn.setAttribute("aria-label", "Clear search input");
    clearSearchBtn.style.cssText =
      "position:absolute;right:10px;top:50%;transform:translateY(-50%);padding:0.3rem 0.7rem;border-radius:999px;border:1px solid #cbd2dc;background:#ffffff;color:#21103d;font-size:0.78rem;font-weight:700;cursor:pointer;display:none;";
    searchInput.style.paddingRight = "4.5rem";
    searchInput.parentElement.appendChild(clearSearchBtn);

    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      clearSearchBtn.style.display = "none";
      searchInput.focus();
      filterPrograms();
    });
  }

  if (!resultsCounter) {
    resultsCounter = document.createElement("p");
    resultsCounter.id = "results-counter";
    resultsCounter.style.cssText =
      "font-size:0.85rem;font-weight:700;color:#4b2e83;margin:0;";
    controlsBar.appendChild(resultsCounter);
  }
}

function updateResultsCounter(count) {
  if (!resultsCounter) return;
  const label = count === 1 ? "degree program" : "degree programs";
  const categoryText = currentCategory === "all" ? "All Fields" : currentCategory;
  resultsCounter.textContent = `Showing ${count} ${label} (${categoryText})`;
}

function displayPrograms(programList) {
  if (!programGrid) return;
  programGrid.innerHTML = "";
  updateResultsCounter(programList.length);

  if (programList.length === 0) {
    if (noResultsMsg) noResultsMsg.classList.remove("hidden");
    return;
  }

  if (noResultsMsg) noResultsMsg.classList.add("hidden");

  programList.forEach(function (program) {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${program.name}. Click or press Enter to flip for details.`);

    const concPillsHtml = program.concentrations
      .map(function (item) {
        return `<button type="button" class="focus-pill" data-focus="${item}" style="padding:0.2rem 0.55rem;border-radius:999px;border:1px solid rgba(255,255,255,0.45);background:rgba(255,255,255,0.14);color:#ffffff;font-size:0.72rem;font-weight:600;cursor:pointer;">${item}</button>`;
      })
      .join("");

    const topicPillsHtml = program.studyTopics
      .map(function (topic) {
        return `<span style="padding:0.18rem 0.5rem;border-radius:999px;background:rgba(255,255,255,0.08);color:#f3effb;font-size:0.7rem;">${topic}</span>`;
      })
      .join("");

    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <div class="card-photo-wrap">
            <img
              src="${program.image}"
              alt="${program.imageAlt}"
              onerror="this.parentElement.classList.add('no-photo')"
            >
            <span class="card-tag card-tag-overlay">${program.category}</span>
          </div>
          <div class="card-front-body">
            <div>
              <h3>${program.name}</h3>
              <p class="card-sub">${program.subtitle}</p>
            </div>
            <span class="flip-prompt">Click card to flip &rarr;</span>
          </div>
        </div>

        <div class="flip-card-back">
          <div>
            <p>${program.description}</p>
            <div style="margin-top:0.55rem;">
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.6px;opacity:0.9;margin-bottom:0.25rem;">Concentrations</div>
              <div class="focus-pills" style="display:flex;flex-wrap:wrap;gap:0.3rem;">
                ${concPillsHtml}
              </div>
            </div>
            <div style="margin-top:0.45rem;">
              <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.6px;opacity:0.85;margin-bottom:0.2rem;">General Study Topics</div>
              <div style="display:flex;flex-wrap:wrap;gap:0.3rem;">
                ${topicPillsHtml}
              </div>
            </div>
            <p class="focus-note" style="font-size:0.74rem;margin-top:0.4rem;opacity:0.92;">Tap a concentration to highlight</p>
          </div>
          <div class="back-actions">
            <a href="${program.link}" target="_blank" rel="noopener noreferrer" class="learn-more-btn">
              Learn More &rarr;
            </a>
            <button type="button" class="flip-back-btn">Flip Back</button>
          </div>
        </div>
      </div>
    `;

    function toggleFlip() {
      card.classList.toggle("is-flipped");
    }

    card.addEventListener("click", function (event) {
      if (event.target.closest(".learn-more-btn")) {
        return;
      }

      if (event.target.closest(".flip-back-btn")) {
        event.stopPropagation();
        card.classList.remove("is-flipped");
        return;
      }

      const pill = event.target.closest(".focus-pill");
      if (pill) {
        event.stopPropagation();
        const allPills = card.querySelectorAll(".focus-pill");
        allPills.forEach(function (p) {
          p.style.background = "rgba(255,255,255,0.14)";
          p.style.color = "#ffffff";
        });
        pill.style.background = "#ffffff";
        pill.style.color = "#21103d";

        const note = card.querySelector(".focus-note");
        if (note) {
          note.textContent = `Highlighted concentration: ${pill.getAttribute("data-focus")}`;
        }
        return;
      }

      toggleFlip();
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        if (document.activeElement && (
          document.activeElement.classList.contains("learn-more-btn") ||
          document.activeElement.classList.contains("flip-back-btn") ||
          document.activeElement.classList.contains("focus-pill")
        )) {
          return;
        }
        event.preventDefault();
        toggleFlip();
      }
    });

    programGrid.appendChild(card);
  });
}

function filterPrograms() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";

  if (clearSearchBtn) {
    clearSearchBtn.style.display = searchTerm.length > 0 ? "block" : "none";
  }

  const filtered = programs.filter(function (program) {
    const matchesCategory =
      currentCategory === "all" || program.category === currentCategory;

    const matchesSearch =
      program.name.toLowerCase().includes(searchTerm) ||
      program.subtitle.toLowerCase().includes(searchTerm) ||
      program.description.toLowerCase().includes(searchTerm) ||
      program.category.toLowerCase().includes(searchTerm) ||
      program.concentrations.some(function (c) {
        return c.toLowerCase().includes(searchTerm);
      }) ||
      program.studyTopics.some(function (t) {
        return t.toLowerCase().includes(searchTerm);
      });

    return matchesCategory && matchesSearch;
  });

  displayPrograms(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", filterPrograms);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    currentCategory = button.getAttribute("data-category") || "all";
    filterPrograms();
  });
});

displayPrograms(programs);