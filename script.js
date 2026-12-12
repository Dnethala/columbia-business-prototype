const programs = [
  {
    id: "accounting",
    title: "Accounting (B.S. / B.A.)",
    category: "business",
    categoryLabel: "Business & Finance",
    image: "accounting.jpg",
    imageAlt: "Students working on accounting and financial spreadsheets",
    subtitle: "Financial Reporting, Auditing & Tax",
    summary:
      "Build a strong foundation in financial accounting, managerial decision-making, auditing, and taxation. Prepares students for corporate finance roles, public accounting, and graduate CPA pathways.",
    url: "https://www.columbiasc.edu/academics/undergraduate-degrees"
  },
  {
    id: "business-admin",
    title: "Business Administration (B.S. / B.A.)",
    category: "business",
    categoryLabel: "Business & Finance",
    image: "business.jpg",
    imageAlt: "Columbia College business students collaborating on a project",
    subtitle: "Management, Marketing & Strategy",
    summary:
      "Explore organizational leadership, marketing strategy, operations, and business analytics through small, discussion-driven classes and real-world case projects with Midlands organizations.",
    url: "https://www.columbiasc.edu/academics/undergraduate-degrees"
  },
  {
    id: "cis",
    title: "Computer Information Systems (B.S.)",
    category: "tech",
    categoryLabel: "Technology & Data",
    image: "cis.jpg",
    imageAlt: "Student coding and designing a web interface on a laptop",
    subtitle: "Software Development, Databases & Cyber Security",
    summary:
      "Combine programming, web development, database systems, and information security with practical business problem-solving to build software and digital tools for modern organizations.",
    url: "https://www.columbiasc.edu/academics/undergraduate-degrees"
  },
  {
    id: "communication",
    title: "Communication (B.A.)",
    category: "comm",
    categoryLabel: "Communication & Leadership",
    image: "communication.jpg",
    imageAlt: "Students practicing public speaking and media communication",
    subtitle: "Public Relations, Digital Media & Leadership",
    summary:
      "Develop persuasive writing, public speaking, digital storytelling, and strategic communication skills tailored for leadership roles in business, nonprofits, and media.",
    url: "https://www.columbiasc.edu/academics/undergraduate-degrees"
  }
];

const programGrid = document.getElementById("program-grid");
const searchInput = document.getElementById("program-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("no-results");

let activeCategory = "all";
let searchQuery = "";

function renderPrograms() {
  if (!programGrid) return;

  const filtered = programs.filter((program) => {
    const matchesCategory =
      activeCategory === "all" || program.category === activeCategory;
    const haystack = `${program.title} ${program.subtitle} ${program.summary} ${program.categoryLabel}`.toLowerCase();
    const matchesSearch = haystack.includes(searchQuery.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  programGrid.innerHTML = "";

  if (filtered.length === 0) {
    if (noResults) noResults.classList.remove("hidden");
    return;
  }

  if (noResults) noResults.classList.add("hidden");

  filtered.forEach((program) => {
    const card = document.createElement("article");
    card.className = "flip-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", `${program.title}. Click or press Enter to flip for details.`);

    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <div class="card-photo-wrap">
            <img
              src="${program.image}"
              alt="${program.imageAlt}"
              onerror="this.parentElement.classList.add('no-photo')"
            >
            <span class="card-tag card-tag-overlay">${program.categoryLabel}</span>
          </div>
          <div class="card-front-body">
            <div>
              <h3>${program.title}</h3>
              <p class="card-sub">${program.subtitle}</p>
            </div>
            <span class="flip-prompt">Click to see program details &rarr;</span>
          </div>
        </div>

        <div class="flip-card-back">
          <div>
            <span class="card-tag" style="background: rgba(255,255,255,0.18); color: #fff; margin-bottom: 0.65rem;">${program.categoryLabel}</span>
            <h3 style="font-size: 1.15rem; margin-bottom: 0.5rem;">${program.title}</h3>
            <p>${program.summary}</p>
          </div>
          <div class="back-actions">
            <a
              href="${program.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="learn-more-btn"
            >Learn More &rarr;</a>
            <button type="button" class="flip-back-btn">&larr; Flip Back</button>
          </div>
        </div>
      </div>
    `;

    const toggleFlip = (event) => {
      if (event.target.closest("a")) return;
      const isFlipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(isFlipped));
    };

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        if (event.target.closest("a")) return;
        event.preventDefault();
        toggleFlip(event);
      }
    });

    programGrid.appendChild(card);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderPrograms();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.filter || "all";
    renderPrograms();
  });
});

renderPrograms();
