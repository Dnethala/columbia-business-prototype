const programs = [
  {
    id: "accounting",
    title: "Accounting",
    degree: "B.S. or B.A.",
    category: "business",
    categoryLabel: "Business & Finance",
    image: "accounting.jpg",
    imageAlt: "Students reviewing financial and accounting reports",
    subtitle: "Financial Reporting, Auditing & Tax",
    overview:
      "Build core skills in financial reporting, auditing, tax, and cost analysis through applied case work.",
    tracks: [
      "Corporate & Public Accounting",
      "Auditing & Assurance",
      "Taxation & Financial Analysis"
    ],
    careers: "CPA Track, Staff Accountant, Financial Analyst, Auditor",
    url: "https://www.columbiasc.edu/academics/undergraduate/accounting"
  },
  {
    id: "business-admin",
    title: "Business Administration",
    degree: "B.S. or B.A.",
    category: "business",
    categoryLabel: "Business & Finance",
    image: "business.jpg",
    imageAlt: "Columbia College business students collaborating on strategy",
    subtitle: "Global Strategic Leadership, Marketing & Analytics",
    overview:
      "Develop leadership, strategy, marketing, and operations skills with real-world business projects.",
    tracks: [
      "Global Strategic Leadership",
      "Marketing & Brand Strategy",
      "Business Analytics & Operations"
    ],
    careers: "Operations Manager, Marketing Lead, Business Analyst, Founder",
    url: "https://www.columbiasc.edu/academics/undergraduate/business-administration-global-strategic-leadership"
  },
  {
    id: "cis",
    title: "Computer Information Systems",
    degree: "B.S.",
    category: "tech",
    categoryLabel: "Technology & Data",
    image: "cis.jpg",
    imageAlt: "Student coding and testing software on a laptop",
    subtitle: "Programming, Databases & Cyber Security",
    overview:
      "Combine software development, web systems, databases, and cyber security with business workflows.",
    tracks: [
      "Software & Web Development",
      "Cyber Security & Network Defense",
      "Database Systems & IT Management"
    ],
    careers: "Software Developer, Systems Analyst, Security Specialist, Web Dev",
    url: "https://www.columbiasc.edu/academics/undergraduate/computer-information-systems"
  },
  {
    id: "communication",
    title: "Communication & Media Studies",
    degree: "B.A.",
    category: "comm",
    categoryLabel: "Communication & Leadership",
    image: "communication.jpg",
    imageAlt: "Students practicing media communication and public speaking",
    subtitle: "Public Relations, Digital Media & Leadership",
    overview:
      "Strengthen public speaking, strategic writing, media production, and leadership for modern teams.",
    tracks: [
      "Strategic Communication & PR",
      "Digital Media & Storytelling",
      "Organizational & Public Leadership"
    ],
    careers: "PR Specialist, Content Strategist, Media Coordinator, Comms Lead",
    url: "https://www.columbiasc.edu/academics/undergraduate/culture-media-studies"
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

  const query = searchQuery.trim().toLowerCase();

  const filtered = programs.filter((program) => {
    const matchesCategory =
      activeCategory === "all" ||
      program.category === activeCategory ||
      program.id === activeCategory;

    const haystack = [
      program.title,
      program.degree,
      program.subtitle,
      program.overview,
      program.categoryLabel,
      program.careers,
      ...program.tracks
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !query || haystack.includes(query);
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
    card.setAttribute(
      "aria-label",
      `${program.title} (${program.degree}). Click or press Enter to flip for concentrations and career paths.`
    );

    const trackItems = program.tracks
      .map((track) => `<li style="margin-bottom: 0.1rem; line-height: 1.25;">${track}</li>`)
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
            <span class="card-tag card-tag-overlay">${program.categoryLabel}</span>
          </div>
          <div class="card-front-body">
            <div>
              <h3>${program.title} <span style="font-weight: 600; font-size: 0.95rem; color: var(--purple);">(${program.degree})</span></h3>
              <p class="card-sub">${program.subtitle}</p>
            </div>
            <span class="flip-prompt">Click to view tracks &amp; careers &rarr;</span>
          </div>
        </div>

        <div class="flip-card-back" style="display: flex; flex-direction: column; justify-content: space-between; gap: 0.45rem;">
          <div>
            <span class="card-tag" style="background: rgba(255,255,255,0.18); color: #fff; margin-bottom: 0.35rem; font-size: 0.72rem; padding: 0.18rem 0.5rem;">${program.degree} &bull; ${program.categoryLabel}</span>
            <h3 style="font-size: 1.05rem; margin-bottom: 0.25rem; line-height: 1.2;">${program.title}</h3>
            <p style="margin-bottom: 0.38rem; font-size: 0.8rem; line-height: 1.32;">${program.overview}</p>
            <div style="font-size: 0.76rem; margin-bottom: 0.35rem;">
              <strong style="display: block; text-transform: uppercase; letter-spacing: 0.5px; font-size: 0.68rem; opacity: 0.9; margin-bottom: 0.12rem;">Study Tracks:</strong>
              <ul style="padding-left: 1rem; margin: 0;">
                ${trackItems}
              </ul>
            </div>
            <p style="font-size: 0.76rem; line-height: 1.3; margin: 0;"><strong>Career Paths:</strong> ${program.careers}</p>
          </div>
          <div class="back-actions" style="margin-top: 0.2rem;">
            <a
              href="${program.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="learn-more-btn"
            >Program Details &rarr;</a>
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
