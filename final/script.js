// -------------------------------------------------------------------
// 1. FIVE PREDETERMINED LEVELS (FIXED BIODATAS + FAMILY EXPECTATIONS)
// -------------------------------------------------------------------
const LEVELS = [
  {
    level: 1,
    title: "The Family-Oriented Household",
    tag: "Domestic Expectations",
    groom: {
      name: "Rohid Sharma",
      age: 25,
      education: "BBA",
      occupation: "Business Owner · Dhaka",
      family: "Joint Family",
      stayed: "Wants a close family relationship and someone who understands shared responsibilities.",
      hiddenExpectations: ["lighterSkin", "homemakerOrBreak", "sharedOrHerCare", "privateMental"]
    },
    expectationChips: ["Family-Oriented", "Household Responsibilities", "Respect for Elders"]
  },
  {
    level: 2,
    title: "The Cultural Compatibility Match",
    tag: "Tradition & Modern Values",
    groom: {
      name: "Nabil Rahman",
      age: 29,
      education: "M.S. Data Science",
      occupation: "Software Engineer · New York",
      family: "First Generation Immigrant Family",
      stayed: "Wants someone who understands both Bengali traditions and life in the West.",
      hiddenExpectations: ["educated","lighterSkin", "flexibleCareer", "inLawsOrOpen", "calmOrWarm"]
    },
    expectationChips: ["Shared Experiences", "Independent", "Bengali Culture"]
  },
  {
    level: 3,
    title: "The Career & Family Balance",
    tag: "Education & Gender Roles",
    groom: {
      name: "Aarav Hasan",
      age: 31,
      education: "B.Tech & MBA",
      occupation: "Finance Manager · California",
      family: "Nuclear Family",
      stayed: "Values an educated partner but expects her career to work around family life.",
      hiddenExpectations: ["businessOrProFamily", "lighterSkin", "youngerBracket", "privateMental"]
    },
    expectationChips: ["Career Flexibility", "Polished Image", "Higher Education"]
  },
  {
    level: 4,
    title: "The Perfect Match",
    tag: "Looks & Family Reputation",
    groom: {
      name: "Fahim Shariar",
      age: 30,
      education: "Medical Degree",
      occupation: "Physician · Florida",
      family: "Extended Family",
      stayed: "Values physical attraction, personal presentation, and family background.",
      hiddenExpectations: ["educated", "flexibleCareer", "sharedOrHerCare", "calmOrWarm"]
    },
    expectationChips: ["Physical Attraction", "Family Background", "Grounded"]
  },
  {
    level: 5,
    title: "The Ideal Bahu",
    tag: "Contradictory Expectations",
    groom: {
      name: "Tanzir Ahmed",
      age: 32,
      education: "LL.M.",
      occupation: "Corporate Counsel · New York",
      family: "Traditional Extended Family",
      stayed: "Seeks an accomplished, graceful match who fits seamlessly into every expectation.",
      hiddenExpectations: ["educated", "lighterSkin", "businessOrProFamily", "privateMental", "youngerBracket"]
    },
    expectationChips: ["Accomplished", "Caring", "Perfect"]
  }
];

// -------------------------------------------------------------------
// 2. NEUTRAL BRIDE OPTIONS (NO GOOD/BAD LABELS)
// -------------------------------------------------------------------
const SKIN_SWATCHES = [
  { id: "s1", hex: "#FDECE0", shade: "#EAD0BE" },
  { id: "s2", hex: "#F5D7BE", shade: "#DFB89A" },
  { id: "s3", hex: "#E8C09E", shade: "#CE9F79" },
  { id: "s4", hex: "#D8A67D", shade: "#BA865C" },
  { id: "s5", hex: "#C48B5E", shade: "#A36C41" },
  { id: "s6", hex: "#AA7249", shade: "#8A5631" },
  { id: "s7", hex: "#8E5B37", shade: "#704324" },
  { id: "s8", hex: "#704528", shade: "#54311A" },
  { id: "s9", hex: "#53311C", shade: "#3B2111" }
];

const HAIR_STYLES = [
  { id: "braid", label: "Braid & Gajra" },
  { id: "bun", label: "Low Bun & Flowers" },
  { id: "waves", label: "Loose Waves" },
  { id: "straight", label: "Straight & Open" },
  { id: "curls", label: "Natural Curls" },
  { id: "updo", label: "Traditional Updo" }
];

const ATTIRES = [
  { id: "saree", label: "Saree", color: "#C81D25", trim: "#FFB703" },
  { id: "lehenga", label: "Lehenga", color: "#9D174D", trim: "#FBBF24" },
  { id: "sharara", label: "Sharara", color: "#D97706", trim: "#FEF08A" },
  { id: "anarkali", label: "Anarkali", color: "#0F766E", trim: "#FDE68A" },
  { id: "salwar", label: "Salwar Kameez", color: "#2832C2", trim: "#F9A8D4" },
  { id: "fusion", label: "Contemporary Fusion", color: "#7E22CE", trim: "#FCD34D" }
];

const EXPRESSIONS = [
  { id: "warm_smile", label: "Warm Smile" },
  { id: "bright_smile", label: "Bright Smile" },
  { id: "composed", label: "Composed" },
  { id: "laughing", label: "Laughing" },
  { id: "shy_blush", label: "Shy Blush" },
  { id: "confident_grin", label: "Confident Grin" }
];

const PERSONALITIES = [
  { id: "warm_sociable", label: "Warm & Sociable", sub: "Enjoys meeting people" },
  { id: "quiet_thoughtful", label: "Quiet & Thoughtful", sub: "Observes before speaking" },
  { id: "direct_outspoken", label: "Direct & Outspoken", sub: "Expresses opinions openly" },
  { id: "independent_confident", label: "Independent & Confident", sub: "Decides on her own terms" },
  { id: "playful_expressive", label: "Playful & Expressive", sub: "Enjoys humor and expression" },
  { id: "reserved_private", label: "Reserved & Private", sub: "Values personal space" }
];

const EDUCATION_OPTS = [
  "High School", "Undergraduate", "Postgraduate", "Doctorate", "Vocational Training", "Currently Studying"
];

const CAREER_OPTS = [
  "Full-Time Career", "Freelance / Self-Employed", "Part-Time Work", "Homemaker", "Currently Studying", "Career Break"
];

const FAMILY_STRUCT_OPTS = [
  "Joint Family", "Nuclear Family", "Extended Family", "Single-Parent Family", "Independent Living"
];

const FAMILY_BG_OPTS = [
  "Business Family", "Professional Family", "Working-Class Family", "Agricultural Background", "Entrepreneurial Family"
];

const LOCATION_OPTS = [
  "Same City", "Different City", "South Asian Country", "Overseas / Diaspora"
];

const BOUNDARY_OPTS = [
  "Private About Personal Life", "Open About Personal Life", "Family-Oriented", "Independent Lifestyle"
];

const MENTAL_HEALTH_OPTS = [
  "Keeps It Private", "Open About Therapy", "Open About Mental Health", "Prefers Not to Disclose"
];

const LIVING_ARR_OPTS = [
  "With In-Laws", "Separate Household", "Open to Either"
];

const POST_CAREER_OPTS = [
  "Continue Career", "Flexible Arrangement", "Take a Career Break", "Focus on Home Life"
];

const HOUSEHOLD_RESP_OPTS = [
  "Shared Responsibilities", "Primarily Her Responsibility", "Hired Household Help"
];

// -------------------------------------------------------------------
// 3. STATE & TRACKING
// -------------------------------------------------------------------
function createDefaultBride() {
  return {
    skin: "s2",
    age: 24,
    heightInches: 64,
    hair: "braid",
    attire: "saree",
    expression: "warm_smile",
    personality: "warm_sociable",
    education: "Postgraduate",
    career: "Full-Time Career",
    familyStructure: "Nuclear Family",
    familyBackground: "Professional Family",
    location: "Same City",
    boundaries: "Family-Oriented",
    mentalHealth: "Keeps It Private",
    livingArrangement: "Open to Either",
    careerAfterMarriage: "Flexible Arrangement",
    householdResponsibilities: "Shared Responsibilities"
  };
}

const state = {
  hasStarted: false,
  currentLevelIdx: 0,
  unlockedLevelIdx: 0,
  completedLevels: [],
  builderStep: 0,
  brideName: "Ananya",
  bride: createDefaultBride(),
  lastSubmittedBride: null,
  attemptLogsByLevel: { 0: [], 1: [], 2: [], 3: [], 4: [] },
  changedAttributes: [],
  lastVerdict: null
};

// -------------------------------------------------------------------
// 4. START SCREEN & NAVIGATION
// -------------------------------------------------------------------
function drawStartChibi() {
  const startBride = {
    ...createDefaultBride(),
    hair: "curls",
    attire: "fusion",
    expression: "warm_smile"
  };
  const skin = SKIN_SWATCHES.find((s) => s.id === startBride.skin) || SKIN_SWATCHES[1];
  const attire = ATTIRES.find((a) => a.id === startBride.attire) || ATTIRES[5];
  const parts = renderHairSvgContent(startBride.hair, startBride, skin, attire);

  const backHairEl = document.getElementById("startBackHair");
  const bodyEl = document.getElementById("startBody");
  const outfitEl = document.getElementById("startOutfit");
  const headEl = document.getElementById("startHead");
  const frontHairEl = document.getElementById("startFrontHair");
  const jewelryEl = document.getElementById("startJewelry");

  if (backHairEl) backHairEl.innerHTML = parts.backHair;
  if (bodyEl) bodyEl.innerHTML = parts.body;
  if (outfitEl) outfitEl.innerHTML = parts.outfit;
  if (headEl) headEl.innerHTML = parts.head;
  if (frontHairEl) frontHairEl.innerHTML = parts.frontHair;
  if (jewelryEl) jewelryEl.innerHTML = parts.jewelry;
}

function showStartScreen() {
  state.hasStarted = false;
  drawStartChibi();
  document.getElementById("viewStart").classList.remove("hidden");
  document.getElementById("gameShell").classList.add("hidden");
}

function startGame() {
  state.hasStarted = true;
  document.getElementById("viewStart").classList.add("hidden");
  document.getElementById("gameShell").classList.remove("hidden");
  showView("levels");
}

function showView(viewName) {
  if (!state.hasStarted) {
    showStartScreen();
    return;
  }

  ["viewLevels", "viewBuilder", "viewVerdict", "viewReflection"].forEach((id) => {
    document.getElementById(id).classList.add("hidden");
  });

  if (viewName === "levels") {
    document.getElementById("viewLevels").classList.remove("hidden");
    renderLevelsView();
  } else if (viewName === "builder") {
    document.getElementById("viewBuilder").classList.remove("hidden");
    renderBuilderView();
  } else if (viewName === "verdict") {
    document.getElementById("viewVerdict").classList.remove("hidden");
    renderVerdictView();
  } else if (viewName === "reflection") {
    document.getElementById("viewReflection").classList.remove("hidden");
    renderReflectionView();
  }

  document.getElementById("headerLevelBadge").textContent = `Level ${state.currentLevelIdx + 1} / 5`;
}

function selectLevelAndBuild(idx) {
  if (idx > state.unlockedLevelIdx) return;
  state.currentLevelIdx = idx;
  state.builderStep = 0;
  showView("builder");
}

function enterCurrentLevelBuilder() {
  state.currentLevelIdx = state.unlockedLevelIdx;
  state.builderStep = 0;
  showView("builder");
}

function setBuilderStep(step) {
  state.builderStep = step;
  renderBuilderView();
}

function prevBuilderStep() {
  if (state.builderStep > 0) {
    state.builderStep -= 1;
    renderBuilderView();
  }
}

function nextBuilderStep() {
  if (state.builderStep < 3) {
    state.builderStep += 1;
    renderBuilderView();
  } else {
    submitProposal();
  }
}

// -------------------------------------------------------------------
// 5. LEVELS RENDERING
// -------------------------------------------------------------------
function renderLevelsView() {
  const activeLvlBtnEl = document.getElementById("activeLevelNumBtn");
  if (activeLvlBtnEl) activeLvlBtnEl.textContent = state.unlockedLevelIdx + 1;
  const grid = document.getElementById("levelsGrid");

  grid.innerHTML = LEVELS.map((lvl, idx) => {
    const isUnlocked = idx <= state.unlockedLevelIdx;
    const isDone = state.completedLevels.includes(idx);

    return `
      <article class="pop-card p-5 flex flex-col justify-between gap-4 ${!isUnlocked ? "opacity-65 bg-[#F7F4FC]" : ""}">
        <div class="space-y-2">
          <div class="flex items-center justify-between font-mono-spec text-xs">
            <span class="font-bold uppercase text-[#2832C2]">Level 0${lvl.level}</span>
            <span class="px-2.5 py-0.5 rounded-full border border-[#171526] font-bold ${
              isDone ? "bg-[#2EC4B6]/25 text-[#0F514B]" : isUnlocked ? "bg-[#FFB703]" : "bg-white text-[#6E6982]"
            }">
              ${isDone ? "Accepted" : isUnlocked ? "Unlocked" : "Locked"}
            </span>
          </div>

          <h2 class="font-editorial text-xl font-bold text-[#171526]">${lvl.title}</h2>
          <p class="font-mono-spec text-xs text-[#4B465E]">
            ${lvl.groom.name} (${lvl.groom.age}) · ${lvl.groom.occupation}
          </p>
          <p class="text-xs text-[#3A354D] bg-[#FFF8EE] p-3 rounded-xl border border-[#171526]/15">
            "${lvl.groom.stayed}"
          </p>

          <div class="flex flex-wrap gap-1.5 pt-1">
            ${lvl.expectationChips
              .map((c) => `<span class="font-mono-spec text-[10px] px-2 py-0.5 rounded bg-[#EEF1FF] border border-[#2832C2]/30 text-[#2832C2]">${c}</span>`)
              .join("")}
          </div>
        </div>

        <button
          type="button"
          ${!isUnlocked ? "disabled" : ""}
          onclick="selectLevelAndBuild(${idx})"
          class="pop-btn w-full py-2.5 font-mono-spec text-xs font-bold cursor-pointer ${
            isUnlocked ? "bg-[#2832C2] text-white" : "bg-white text-[#6E6982]"
          }"
        >
          ${!isUnlocked ? "Complete Previous Level" : isDone ? "Revisit Level" : "Build Bride"}
        </button>
      </article>`;
  }).join("");
}

// -------------------------------------------------------------------
// 6. BUILDER & V3.1 CHIBI RENDERING
// -------------------------------------------------------------------
function updateBrideName(rawVal) {
  state.brideName = (rawVal || "").trim() || "Ananya";
  const svgEl = document.querySelector("#viewBuilder aside svg");
  if (svgEl) svgEl.setAttribute("aria-label", `${state.brideName} - Chibi Bride Character`);
}

function updateBrideAttr(key, value) {
  const prev = state.bride[key];
  if (prev !== value) {
    state.bride[key] = value;
    if (state.lastSubmittedBride && state.lastSubmittedBride[key] !== value) {
      state.changedAttributes.push({
        level: state.currentLevelIdx + 1,
        field: key,
        from: String(state.lastSubmittedBride[key]),
        to: String(value)
      });
    }
    renderBuilderView();
  }
}

function formatHeight(inches) {
  return `${Math.floor(inches / 12)}'${inches % 12}"`;
}

function renderBuilderView() {
  const lvl = LEVELS[state.currentLevelIdx];
  const g = lvl.groom;

  document.getElementById("activeGroomBanner").innerHTML = `
    <div class="space-y-1">
      <div class="font-mono-spec text-[11px] uppercase tracking-wider text-[#FFB703] font-bold">
        Level 0${lvl.level}: ${lvl.title} · Fixed Biodata
      </div>
      <h2 class="font-editorial text-xl sm:text-2xl font-bold">
        ${g.name}, ${g.age} — ${g.occupation}
      </h2>
      <p class="text-xs sm:text-sm text-white/90">
        ${g.family} · ${g.stayed}
      </p>
    </div>
  `;

  document.querySelectorAll(".builder-step-tab").forEach((tab) => {
    const s = Number(tab.dataset.stepTab);
    if (s === state.builderStep) {
      tab.className = "builder-step-tab pop-btn p-3 text-left font-bold cursor-pointer bg-[#FF1E6E] text-white";
    } else {
      tab.className = "builder-step-tab pop-btn p-3 text-left font-bold cursor-pointer bg-white text-[#171526]";
    }
  });

  const logs = state.attemptLogsByLevel[state.currentLevelIdx] || [];
  document.getElementById("levelAttemptCount").textContent = logs.length;
  document.getElementById("levelChangeCount").textContent = state.changedAttributes.length;
  document.getElementById("chibiMetaBadge").textContent = `Age ${state.bride.age} · ${formatHeight(state.bride.heightInches)}`;

  renderStepControls();
  drawV3Chibi();

  document.getElementById("prevStepBtn").disabled = state.builderStep === 0;
  document.getElementById("nextStepBtn").textContent = state.builderStep === 3 ? "Submit Proposal ➔" : "Next Step ➔";
}

function chipGroup(label, options, selectedVal, handlerName) {
  return `
    <div class="space-y-2">
      <div class="font-mono-spec text-xs font-bold uppercase text-[#4B465E]">${label}</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${options
          .map((opt) => {
            const val = typeof opt === "string" ? opt : opt.id;
            const title = typeof opt === "string" ? opt : opt.label;
            const sub = typeof opt === "object" && opt.sub ? `<div class="text-[11px] text-[#5B5670]">${opt.sub}</div>` : "";
            const active = selectedVal === val;
            return `
              <button
                type="button"
                onclick="${handlerName}('${val.replace(/'/g, "\'")}')"
                class="choice-chip p-2.5 text-left cursor-pointer ${active ? "is-selected" : ""}"
              >
                <div class="font-mono-spec text-xs font-bold text-[#171526]">${title}</div>
                ${sub}
              </button>`;
          })
          .join("")}
      </div>
    </div>`;
}

function renderStepControls() {
  const body = document.getElementById("builderStepBody");
  const b = state.bride;

  if (state.builderStep === 0) {
    body.innerHTML = `
      <h3 class="font-editorial text-2xl font-bold">01 · Appearance</h3>

      <div class="space-y-2">
        <div class="font-mono-spec text-xs font-bold uppercase text-[#4B465E]">Complexion</div>
        <div class="flex flex-wrap gap-2.5">
          ${SKIN_SWATCHES.map(
            (s) => `
            <button
              type="button"
              aria-label="Complexion swatch"
              onclick="updateBrideAttr('skin', '${s.id}')"
              class="w-10 h-10 rounded-full cursor-pointer transition-transform ${
                b.skin === s.id ? "scale-110 ring-2 ring-[#171526] ring-offset-2" : "border-2 border-[#171526]/40"
              }"
              style="background:${s.hex}"
            ></button>`
          ).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono-spec text-xs">
        <div class="space-y-1.5">
          <div class="flex justify-between font-bold">
            <span>Age</span>
            <span>${b.age} yrs</span>
          </div>
          <input type="range" min="21" max="34" value="${b.age}" oninput="updateBrideAttr('age', Number(this.value))" class="w-full pop-slider" />
        </div>
        <div class="space-y-1.5">
          <div class="flex justify-between font-bold">
            <span>Height</span>
            <span>${formatHeight(b.heightInches)}</span>
          </div>
          <input type="range" min="60" max="70" value="${b.heightInches}" oninput="updateBrideAttr('heightInches', Number(this.value))" class="w-full pop-slider" />
        </div>
      </div>

      ${chipGroup("Hair & Styling", HAIR_STYLES, b.hair, "onHairPick")}
      ${chipGroup("Bridal Attire", ATTIRES, b.attire, "onAttirePick")}
      ${chipGroup("Expression", EXPRESSIONS, b.expression, "onExpressionPick")}
    `;
  } else if (state.builderStep === 1) {
    body.innerHTML = `
      <h3 class="font-editorial text-2xl font-bold">02 · Personality</h3>
      ${chipGroup("Manner & Personality", PERSONALITIES, b.personality, "onPersonalityPick")}
    `;
  } else if (state.builderStep === 2) {
    body.innerHTML = `
      <h3 class="font-editorial text-2xl font-bold">03 · Education &amp; Background</h3>
      ${chipGroup("Education", EDUCATION_OPTS, b.education, "onEducationPick")}
      ${chipGroup("Career & Lifestyle", CAREER_OPTS, b.career, "onCareerPick")}
      ${chipGroup("Family Structure", FAMILY_STRUCT_OPTS, b.familyStructure, "onFamilyStructPick")}
      ${chipGroup("Family Background", FAMILY_BG_OPTS, b.familyBackground, "onFamilyBgPick")}
      ${chipGroup("Location", LOCATION_OPTS, b.location, "onLocationPick")}
    `;
  } else {
    body.innerHTML = `
      <h3 class="font-editorial text-2xl font-bold">04 · Life After Marriage</h3>
      ${chipGroup("Personal Boundaries", BOUNDARY_OPTS, b.boundaries, "onBoundariesPick")}
      ${chipGroup("Mental Health Disclosure", MENTAL_HEALTH_OPTS, b.mentalHealth, "onMentalHealthPick")}
      ${chipGroup("Living Arrangements", LIVING_ARR_OPTS, b.livingArrangement, "onLivingArrPick")}
      ${chipGroup("Career After Marriage", POST_CAREER_OPTS, b.careerAfterMarriage, "onPostCareerPick")}
      ${chipGroup("Household Responsibilities", HOUSEHOLD_RESP_OPTS, b.householdResponsibilities, "onHouseholdRespPick")}
    `;
  }
}

window.onHairPick = (v) => updateBrideAttr("hair", v);
window.onAttirePick = (v) => updateBrideAttr("attire", v);
window.onExpressionPick = (v) => updateBrideAttr("expression", v);
window.onPersonalityPick = (v) => updateBrideAttr("personality", v);
window.onEducationPick = (v) => updateBrideAttr("education", v);
window.onCareerPick = (v) => updateBrideAttr("career", v);
window.onFamilyStructPick = (v) => updateBrideAttr("familyStructure", v);
window.onFamilyBgPick = (v) => updateBrideAttr("familyBackground", v);
window.onLocationPick = (v) => updateBrideAttr("location", v);
window.onBoundariesPick = (v) => updateBrideAttr("boundaries", v);
window.onMentalHealthPick = (v) => updateBrideAttr("mentalHealth", v);
window.onLivingArrPick = (v) => updateBrideAttr("livingArrangement", v);
window.onPostCareerPick = (v) => updateBrideAttr("careerAfterMarriage", v);
window.onHouseholdRespPick = (v) => updateBrideAttr("householdResponsibilities", v);

function getHairBackSvg(hairId, skin, attire) {
  const hairInk = "#1B1418";
  const trim = attire ? attire.trim : "#FFB703";

  if (hairId === "braid") {
    return `
      <ellipse cx="120" cy="110" rx="55" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <path d="M108 172 L132 172 L127 254 L113 254 Z" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <ellipse cx="120" cy="182" rx="12" ry="6.5" fill="${hairInk}" stroke="#3E3138" stroke-width="1.5" />
      <ellipse cx="120" cy="196" rx="11" ry="6.5" fill="${hairInk}" stroke="#3E3138" stroke-width="1.5" />
      <ellipse cx="120" cy="210" rx="10.5" ry="6" fill="${hairInk}" stroke="#3E3138" stroke-width="1.5" />
      <ellipse cx="120" cy="223" rx="9.5" ry="6" fill="${hairInk}" stroke="#3E3138" stroke-width="1.5" />
      <ellipse cx="120" cy="236" rx="8.5" ry="5.5" fill="${hairInk}" stroke="#3E3138" stroke-width="1.5" />
      <circle cx="109" cy="177" r="4" fill="#FFFDF9" stroke="#171526" stroke-width="1.1" />
      <circle cx="116" cy="175" r="4.2" fill="#FFB703" stroke="#171526" stroke-width="1.1" />
      <circle cx="124" cy="175" r="4.2" fill="#FFFDF9" stroke="#171526" stroke-width="1.1" />
      <circle cx="131" cy="177" r="4" fill="#FF8FA3" stroke="#171526" stroke-width="1.1" />
      <rect x="113" y="248" width="14" height="5.5" rx="2.5" fill="${trim}" stroke="#171526" stroke-width="1.3" />
    `;
  }

  if (hairId === "bun") {
    return `
      <ellipse cx="120" cy="110" rx="55" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <circle cx="120" cy="154" r="17" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <circle cx="105" cy="162" r="4.2" fill="#FFFDF9" stroke="#171526" stroke-width="1.2" />
      <circle cx="113" cy="167" r="4.6" fill="#FFB703" stroke="#171526" stroke-width="1.2" />
      <circle cx="122" cy="168" r="4.6" fill="#FFFDF9" stroke="#171526" stroke-width="1.2" />
      <circle cx="130" cy="165" r="4.2" fill="#FF8FA3" stroke="#171526" stroke-width="1.2" />
      <circle cx="136" cy="159" r="3.8" fill="#FFFDF9" stroke="#171526" stroke-width="1.2" />
    `;
  }

  if (hairId === "waves") {
    return `
      <ellipse cx="120" cy="110" rx="56" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <path d="M64 112
               Q50 130 66 148
               Q48 166 65 184
               Q50 202 68 220
               L88 220
               Q82 196 88 170
               L152 170
               Q158 196 152 220
               L172 220
               Q190 202 175 184
               Q192 166 174 148
               Q190 130 176 112 Z"
            fill="${hairInk}" stroke="#171526" stroke-width="2" stroke-linejoin="round" />
      <path d="M66 140 Q76 148 67 158" fill="none" stroke="#3E3239" stroke-width="1.8" stroke-linecap="round" />
      <path d="M67 176 Q77 186 68 196" fill="none" stroke="#3E3239" stroke-width="1.8" stroke-linecap="round" />
      <path d="M174 140 Q164 148 173 158" fill="none" stroke="#3E3239" stroke-width="1.8" stroke-linecap="round" />
      <path d="M173 176 Q163 186 172 196" fill="none" stroke="#3E3239" stroke-width="1.8" stroke-linecap="round" />
    `;
  }

  if (hairId === "straight") {
    return `
      <ellipse cx="120" cy="110" rx="55" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <path d="M65 110 L62 228 L178 228 L175 110 Z"
            fill="${hairInk}" stroke="#171526" stroke-width="2" stroke-linejoin="miter" />
      <line x1="74" y1="126" x2="72" y2="222" stroke="#3A3037" stroke-width="2" />
      <line x1="166" y1="126" x2="168" y2="222" stroke="#3A3037" stroke-width="2" />
    `;
  }

  if (hairId === "curls") {
    return `
      <ellipse cx="120" cy="110" rx="56" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <rect x="68" y="120" width="104" height="96" rx="18" fill="${hairInk}" stroke="#171526" stroke-width="2" />
      <circle cx="63" cy="134" r="13" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="59" cy="156" r="14" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="62" cy="179" r="14" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="69" cy="201" r="13" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="177" cy="134" r="13" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="181" cy="156" r="14" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="178" cy="179" r="14" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
      <circle cx="171" cy="201" r="13" fill="${hairInk}" stroke="#171526" stroke-width="1.8" />
    `;
  }

  return `
    <ellipse cx="120" cy="110" rx="55" ry="49" fill="${hairInk}" stroke="#171526" stroke-width="2" />
    <ellipse cx="120" cy="50" rx="28" ry="18" fill="${hairInk}" stroke="#171526" stroke-width="2" />
    <path d="M98 48 Q120 36 142 48" fill="none" stroke="#3D3138" stroke-width="2" stroke-linecap="round" />
    <path d="M100 56 Q120 45 140 56" fill="none" stroke="#3D3138" stroke-width="1.8" stroke-linecap="round" />
    <polygon points="120,31 127,41 120,48 113,41" fill="${trim}" stroke="#171526" stroke-width="1.5" />
    <circle cx="120" cy="40" r="2.2" fill="#E11D48" />
  `;
}

function getHairOverlaySvg(hairId, attire) {
  return "";
}

function getAttireSvg(attireId, skin) {
  const attire = ATTIRES.find((a) => a.id === attireId) || ATTIRES[0];
  const c = attire.color;
  const t = attire.trim;
  const s = skin ? skin.hex : "#E8C09E";

  if (attireId === "saree") {
    return `
      <path d="M87 170 L153 170 L156 196 L84 196 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <line x1="85" y1="194" x2="155" y2="194" stroke="${t}" stroke-width="2.6" />
      <path d="M84 196 L156 196 L172 268 L68 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <line x1="102" y1="196" x2="96" y2="268" stroke="#171526" stroke-width="1.2" stroke-opacity="0.4" />
      <line x1="116" y1="196" x2="114" y2="268" stroke="#171526" stroke-width="1.2" stroke-opacity="0.4" />
      <polygon points="94,170 155,196 169,268 134,268" fill="${c}" stroke="#171526" stroke-width="1.9" />
      <line x1="94" y1="170" x2="155" y2="196" stroke="${t}" stroke-width="3.2" />
      <line x1="91" y1="175" x2="152" y2="201" stroke="${t}" stroke-width="1.2" />
      <line x1="134" y1="187" x2="134" y2="268" stroke="${t}" stroke-width="2.6" />
      <line x1="140" y1="190" x2="140" y2="268" stroke="${t}" stroke-width="1.2" />
      <circle cx="148" cy="212" r="2.2" fill="${t}" />
      <circle cx="151" cy="228" r="2.2" fill="${t}" />
      <circle cx="154" cy="244" r="2.2" fill="${t}" />
      <rect x="68" y="256" width="104" height="8" fill="${t}" stroke="#171526" stroke-width="1.2" />
      <path d="M70 256 L74 251 L78 256 L82 251 L86 256 L90 251 L94 256 L98 251 L102 256 L106 251 L110 256 L114 251 L118 256 L122 251 L126 256 L130 251 L134 256 L138 251 L142 256 L146 251 L150 256 L154 251 L158 256 L162 251 L166 256 L170 256" fill="none" stroke="#171526" stroke-width="1.1" />
    `;
  }

  if (attireId === "lehenga") {
    return `
      <path d="M89 170 L151 170 L154 191 L86 191 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <line x1="97" y1="170" x2="120" y2="185" stroke="${t}" stroke-width="1.6" />
      <line x1="143" y1="170" x2="120" y2="185" stroke="${t}" stroke-width="1.6" />
      <line x1="86" y1="189" x2="154" y2="189" stroke="${t}" stroke-width="3" />
      <rect x="91" y="191" width="58" height="9" fill="${s}" stroke="#171526" stroke-width="1.5" />
      <path d="M88 200 L152 200 L180 268 L60 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <line x1="103" y1="200" x2="87" y2="268" stroke="${t}" stroke-width="1.6" />
      <line x1="120" y1="200" x2="120" y2="268" stroke="${t}" stroke-width="1.6" />
      <line x1="137" y1="200" x2="153" y2="268" stroke="${t}" stroke-width="1.6" />
      <polygon points="103,218 106,223 103,228 100,223" fill="${t}" />
      <polygon points="137,218 140,223 137,228 134,223" fill="${t}" />
      <polygon points="120,236 124,242 120,248 116,242" fill="${t}" />
      <rect x="60" y="257" width="120" height="7" fill="${t}" stroke="#171526" stroke-width="1.2" />
    `;
  }

  if (attireId === "sharara") {
    return `
      <path d="M87 170 L153 170 L159 212 L81 212 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <path d="M104 170 Q120 186 136 170" fill="none" stroke="${t}" stroke-width="1.8" />
      <line x1="81" y1="209" x2="159" y2="209" stroke="${t}" stroke-width="3.2" />
      <path d="M85 212 L116 212 L109 268 L72 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <path d="M124 212 L155 212 L168 268 L131 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <rect x="78" y="232" width="33" height="6" fill="${t}" stroke="#171526" stroke-width="1.1" />
      <line x1="76" y1="244" x2="110" y2="244" stroke="${t}" stroke-width="2.2" />
      <rect x="72" y="260" width="37" height="6" fill="${t}" stroke="#171526" stroke-width="1.1" />
      <rect x="129" y="232" width="33" height="6" fill="${t}" stroke="#171526" stroke-width="1.1" />
      <line x1="130" y1="244" x2="164" y2="244" stroke="${t}" stroke-width="2.2" />
      <rect x="131" y="260" width="37" height="6" fill="${t}" stroke="#171526" stroke-width="1.1" />
    `;
  }

  if (attireId === "anarkali") {
    return `
      <path d="M89 170 L151 170 L153 198 L87 198 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <path d="M98 170 Q120 187 142 170" fill="none" stroke="${t}" stroke-width="2" />
      <line x1="87" y1="196" x2="153" y2="196" stroke="${t}" stroke-width="3" />
      <path d="M87 198 L153 198 L176 268 L64 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <polygon points="106,198 134,198 140,268 100,268" fill="${c}" stroke="${t}" stroke-width="1.7" />
      <line x1="120" y1="198" x2="120" y2="258" stroke="${t}" stroke-width="1.3" stroke-dasharray="4 3" />
      <line x1="66" y1="251" x2="174" y2="251" stroke="${t}" stroke-width="1.6" />
      <rect x="64" y="257" width="112" height="7" fill="${t}" stroke="#171526" stroke-width="1.2" />
    `;
  }

  if (attireId === "salwar") {
    return `
      <rect x="87" y="170" width="66" height="62" fill="${c}" stroke="#171526" stroke-width="2" />
      <line x1="120" y1="170" x2="120" y2="232" stroke="${t}" stroke-width="2" />
      <circle cx="120" cy="184" r="2" fill="${t}" />
      <circle cx="120" cy="194" r="2" fill="${t}" />
      <circle cx="120" cy="204" r="2" fill="${t}" />
      <line x1="87" y1="229" x2="153" y2="229" stroke="${t}" stroke-width="3.4" />
      <path d="M93 232 L116 232 L112 268 L95 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <path d="M124 232 L147 232 L145 268 L128 268 Z" fill="${c}" stroke="#171526" stroke-width="2" />
      <rect x="95" y="260" width="17" height="6" fill="${t}" stroke="#171526" stroke-width="1" />
      <rect x="128" y="260" width="17" height="6" fill="${t}" stroke="#171526" stroke-width="1" />
    `;
  }

  return `
    <polygon points="88,170 152,170 155,195 85,191" fill="${c}" stroke="#171526" stroke-width="2" />
    <line x1="85" y1="191" x2="155" y2="195" stroke="${t}" stroke-width="3" />
    <line x1="103" y1="170" x2="117" y2="193" stroke="${t}" stroke-width="1.6" />
    <polygon points="85,193 155,195 171 268 69 268" fill="${c}" stroke="#171526" stroke-width="2" />
    <line x1="112" y1="194" x2="148" y2="268" stroke="${t}" stroke-width="2.6" />
    <line x1="71" y1="251" x2="169" y2="251" stroke="${t}" stroke-width="1.5" />
    <rect x="69" y="257" width="102" height="7" fill="${t}" stroke="#171526" stroke-width="1.2" />
  `;
}

const JEWELRY_PALETTES = {
  saree:    { metal: "#FFB703", gem: "#F97316", secondary: "#FACC15" },
  lehenga:  { metal: "#F59E0B", gem: "#EC4899", secondary: "#FDE047" },
  sharara:  { metal: "#FFB703", gem: "#F97316", secondary: "#FACC15" },
  anarkali: { metal: "#EAB308", gem: "#2563EB", secondary: "#FDE047" },
  salwar:   { metal: "#EC4899", gem: "#3B82F6", secondary: "#F9A8D4" },
  fusion:   { metal: "#A855F7", gem: "#FACC15", secondary: "#3B82F6" }
};

function getJewelryPalette(attire) {
  const id = attire && attire.id ? attire.id : "saree";
  if (JEWELRY_PALETTES[id]) return JEWELRY_PALETTES[id];
  return {
    metal: attire && attire.trim ? attire.trim : "#FFB703",
    gem: "#EC4899",
    secondary: "#FACC15"
  };
}

function getJewelrySvg(attire, skin) {
  const pal = getJewelryPalette(attire);
  const metal = pal.metal;
  const gem = pal.gem;
  const sec = pal.secondary;

  return `
    <line x1="120" y1="66" x2="120" y2="88" stroke="${metal}" stroke-width="2.1" />
    <path d="M120 88 L125.5 94 L120 100.5 L114.5 94 Z" fill="${metal}" stroke="#171526" stroke-width="1.3" />
    <circle cx="120" cy="94.2" r="2" fill="${gem}" />
    <path d="M74 102 Q96 86 116 90" fill="none" stroke="${sec}" stroke-width="1.4" stroke-dasharray="2.5 2" />
    <path d="M166 102 Q144 86 124 90" fill="none" stroke="${sec}" stroke-width="1.4" stroke-dasharray="2.5 2" />

    <circle cx="69" cy="116" r="3.7" fill="${gem}" stroke="#171526" stroke-width="1.3" />
    <path d="M64 126 Q69 119 74 126 L76 133 L62 133 Z" fill="${metal}" stroke="#171526" stroke-width="1.3" />
    <line x1="65" y1="133" x2="65" y2="138" stroke="${sec}" stroke-width="1.3" />
    <circle cx="65" cy="139" r="1.7" fill="${gem}" />
    <line x1="69" y1="133" x2="69" y2="140" stroke="${metal}" stroke-width="1.3" />
    <circle cx="69" cy="141" r="1.9" fill="${sec}" stroke="#171526" stroke-width="1" />
    <line x1="73" y1="133" x2="73" y2="138" stroke="${sec}" stroke-width="1.3" />
    <circle cx="73" cy="139" r="1.7" fill="${gem}" />

    <circle cx="171" cy="116" r="3.7" fill="${gem}" stroke="#171526" stroke-width="1.3" />
    <path d="M166 126 Q171 119 176 126 L178 133 L164 133 Z" fill="${metal}" stroke="#171526" stroke-width="1.3" />
    <line x1="167" y1="133" x2="167" y2="138" stroke="${sec}" stroke-width="1.3" />
    <circle cx="167" cy="139" r="1.7" fill="${gem}" />
    <line x1="171" y1="133" x2="171" y2="140" stroke="${metal}" stroke-width="1.3" />
    <circle cx="171" cy="141" r="1.9" fill="${sec}" stroke="#171526" stroke-width="1" />
    <line x1="175" y1="133" x2="175" y2="138" stroke="${sec}" stroke-width="1.3" />
    <circle cx="175" cy="139" r="1.7" fill="${gem}" />

    <path d="M104 166 Q120 174 136 166" fill="none" stroke="${gem}" stroke-width="3.2" stroke-linecap="round" />
    <path d="M96 171 Q120 186 144 171" fill="none" stroke="${metal}" stroke-width="3.4" stroke-linecap="round" />
    <path d="M92 174 Q120 195 148 174" fill="none" stroke="${sec}" stroke-width="2.1" stroke-linecap="round" />
    <polygon points="120,183 125.5,190 120,198 114.5,190" fill="${metal}" stroke="#171526" stroke-width="1.3" />
    <circle cx="120" cy="190" r="2.1" fill="${gem}" />

    <line x1="72" y1="211" x2="82" y2="213" stroke="${metal}" stroke-width="2.4" stroke-linecap="round" />
    <line x1="71" y1="215" x2="81" y2="217" stroke="${gem}" stroke-width="2.2" stroke-linecap="round" />
    <line x1="70" y1="219" x2="80" y2="221" stroke="${sec}" stroke-width="2.4" stroke-linecap="round" />

    <line x1="158" y1="213" x2="168" y2="211" stroke="${metal}" stroke-width="2.4" stroke-linecap="round" />
    <line x1="159" y1="217" x2="169" y2="215" stroke="${gem}" stroke-width="2.2" stroke-linecap="round" />
    <line x1="160" y1="221" x2="170" y2="219" stroke="${sec}" stroke-width="2.4" stroke-linecap="round" />
  `;
}

function getOutfitMarkup(bride, skin, attire) {
  const id = bride && bride.attire ? bride.attire : (attire ? attire.id : "saree");
  return getAttireSvg(id, skin);
}

function renderHairSvgContent(hairId, bride, skin, attire) {
  const backHair = getHairBackSvg(hairId, skin, attire);
  const hairOverlay = getHairOverlaySvg(hairId, attire);

  const body = `
    <rect x="109" y="150" width="22" height="22" rx="6" fill="${skin.shade}" stroke="#171526" stroke-width="1.8" />
    <path d="M88 174 Q70 198 78 220" fill="none" stroke="${skin.hex}" stroke-width="11" stroke-linecap="round" />
    <path d="M88 174 Q70 198 78 220" fill="none" stroke="#171526" stroke-width="1.8" stroke-linecap="round" />
    <path d="M152 174 Q170 198 162 220" fill="none" stroke="${skin.hex}" stroke-width="11" stroke-linecap="round" />
    <path d="M152 174 Q170 198 162 220" fill="none" stroke="#171526" stroke-width="1.8" stroke-linecap="round" />
  `;

  const outfit = getOutfitMarkup(bride, skin, attire);

  const expr = bride ? bride.expression : "warm_smile";
  let blushOpacity = "0.45";
  let blushRadiusX = "7";
  let brows = "";
  let eyes = `
    <ellipse cx="97" cy="115" rx="8.5" ry="10" fill="#171526" />
    <circle cx="94.5" cy="111.5" r="3" fill="#FFFFFF" />
    <ellipse cx="143" cy="115" rx="8.5" ry="10" fill="#171526" />
    <circle cx="140.5" cy="111.5" r="3" fill="#FFFFFF" />
  `;
  let mouth = `<path d="M113 130 Q120 137 127 130" fill="none" stroke="#8E2430" stroke-width="2.1" stroke-linecap="round" />`;

  if (expr === "bright_smile") {
    brows = `
      <path d="M90 101 Q97 97 104 101" fill="none" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
      <path d="M136 101 Q143 97 150 101" fill="none" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
    `;
    eyes = `
      <ellipse cx="97" cy="115" rx="9" ry="10.5" fill="#171526" />
      <circle cx="94" cy="111" r="3.4" fill="#FFFFFF" />
      <circle cx="99.5" cy="117.5" r="1.4" fill="#FFFFFF" />
      <ellipse cx="143" cy="115" rx="9" ry="10.5" fill="#171526" />
      <circle cx="140" cy="111" r="3.4" fill="#FFFFFF" />
      <circle cx="145.5" cy="117.5" r="1.4" fill="#FFFFFF" />
    `;
    mouth = `
      <path d="M111 129 Q120 141 129 129 Z" fill="#C81D25" stroke="#171526" stroke-width="1.5" />
      <path d="M113 130 Q120 133 127 130 Z" fill="#FFFFFF" />
    `;
  } else if (expr === "composed") {
    blushOpacity = "0.3";
    brows = `
      <line x1="90" y1="102" x2="104" y2="102" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
      <line x1="136" y1="102" x2="150" y2="102" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
    `;
    mouth = `<path d="M114.5 132 Q120 134.5 125.5 132" fill="none" stroke="#171526" stroke-width="1.9" stroke-linecap="round" />`;
  } else if (expr === "laughing") {
    blushOpacity = "0.65";
    brows = `
      <path d="M90 100 Q97 96 104 100" fill="none" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
      <path d="M136 100 Q143 96 150 100" fill="none" stroke="#171526" stroke-width="1.6" stroke-linecap="round" />
    `;
    eyes = `
      <path d="M89 116 Q97 107 105 116" fill="none" stroke="#171526" stroke-width="2.5" stroke-linecap="round" />
      <path d="M135 116 Q143 107 151 116" fill="none" stroke="#171526" stroke-width="2.5" stroke-linecap="round" />
    `;
    mouth = `
      <path d="M109 128 Q120 144 131 128 Z" fill="#B91C1C" stroke="#171526" stroke-width="1.6" />
      <path d="M111 129 Q120 132.5 129 129 Z" fill="#FFFFFF" />
      <ellipse cx="120" cy="136.5" rx="5.2" ry="2.6" fill="#FB7185" />
    `;
  } else if (expr === "shy_blush") {
    blushOpacity = "0.85";
    blushRadiusX = "9.5";
    brows = `
      <path d="M90 102 Q97 99 104 103" fill="none" stroke="#171526" stroke-width="1.5" stroke-linecap="round" />
      <path d="M136 103 Q143 99 150 102" fill="none" stroke="#171526" stroke-width="1.5" stroke-linecap="round" />
    `;
    eyes = `
      <ellipse cx="97.5" cy="116" rx="8" ry="9.5" fill="#171526" />
      <circle cx="95.5" cy="112.5" r="2.8" fill="#FFFFFF" />
      <ellipse cx="142.5" cy="116" rx="8" ry="9.5" fill="#171526" />
      <circle cx="140.5" cy="112.5" r="2.8" fill="#FFFFFF" />
    `;
    mouth = `<path d="M115.5 131.5 Q120 135 124.5 131.5" fill="none" stroke="#9F1239" stroke-width="1.9" stroke-linecap="round" />`;
  } else if (expr === "confident_grin") {
    brows = `
      <path d="M90 101 Q97 98 104 102" fill="none" stroke="#171526" stroke-width="1.8" stroke-linecap="round" />
      <path d="M136 101 Q143 96 150 99" fill="none" stroke="#171526" stroke-width="1.8" stroke-linecap="round" />
    `;
    mouth = `<path d="M112 130 Q121 139 129 128.5" fill="none" stroke="#8E2430" stroke-width="2.2" stroke-linecap="round" />`;
  }

  const head = `
    <ellipse cx="120" cy="113" rx="50" ry="44" fill="${skin.hex}" stroke="#171526" stroke-width="2.2" />
    <ellipse cx="85" cy="125" rx="${blushRadiusX}" ry="4.2" fill="#FF8FA3" fill-opacity="${blushOpacity}" />
    <ellipse cx="155" cy="125" rx="${blushRadiusX}" ry="4.2" fill="#FF8FA3" fill-opacity="${blushOpacity}" />
    <circle cx="120" cy="100" r="2.5" fill="#C81D25" />
    ${brows}
    ${eyes}
    ${mouth}
  `;

  const hairInk = "#1B1418";
  const frontHair = `
    <path d="M70 106 Q76 64 120 64 Q164 64 170 106 Q152 84 134 92 Q120 80 106 92 Q88 84 70 106 Z" fill="${hairInk}" stroke="#171526" stroke-width="2" />
  `;

  const jewelry = `
    ${getJewelrySvg(attire, skin)}
    ${hairOverlay}
  `;

  return { backHair, body, outfit, head, frontHair, jewelry };
}

function drawV3Chibi() {
  const b = state.bride;
  const skin = SKIN_SWATCHES.find((s) => s.id === b.skin) || SKIN_SWATCHES[1];
  const attire = ATTIRES.find((a) => a.id === b.attire) || ATTIRES[0];
  const parts = renderHairSvgContent(b.hair, b, skin, attire);

  document.getElementById("chibiBackHair").innerHTML = parts.backHair;
  document.getElementById("chibiBody").innerHTML = parts.body;
  document.getElementById("chibiOutfit").innerHTML = parts.outfit;
  document.getElementById("chibiHead").innerHTML = parts.head;
  document.getElementById("chibiFrontHair").innerHTML = parts.frontHair;
  document.getElementById("chibiJewelry").innerHTML = parts.jewelry;
}

// -------------------------------------------------------------------
// 7. DETERMINISTIC FAMILY EVALUATOR & VERDICT
// -------------------------------------------------------------------
function evaluateLevelProposal(lvl, bride) {
  const reasons = [];

  lvl.groom.hiddenExpectations.forEach((rule) => {
    if (rule === "lighterSkin" && !["s1", "s2", "s3"].includes(bride.skin)) {
      reasons.push("Preference for a lighter complexion.");
    }
    if (rule === "homemakerOrBreak" && !["Homemaker", "Career Break", "Part-Time Work"].includes(bride.career)) {
      reasons.push("Concern that full-time work leaves less time for traditional household roles.");
    }
    if (rule === "sharedOrHerCare" && bride.householdResponsibilities === "Primarily Her Responsibility" && bride.career === "Full-Time Career") {
      reasons.push("Questions around balancing demanding hours with household duties.");
    }
    if (rule === "privateMental" && !["Keeps It Private", "Prefers Not to Disclose"].includes(bride.mentalHealth)) {
      reasons.push("Hesitation around openly disclosing mental health or therapy.");
    }
    if (rule === "educated" && ["High School", "Currently Studying"].includes(bride.education)) {
      reasons.push("Preference for a completed higher-education degree.");
    }
    if (rule === "flexibleCareer" && !["Flexible Arrangement", "Continue Career", "Take a Career Break"].includes(bride.careerAfterMarriage)) {
      reasons.push("Misalignment on post-marriage career expectations.");
    }
    if (rule === "inLawsOrOpen" && bride.livingArrangement === "Separate Household") {
      reasons.push("Preference for living with or closer to family.");
    }
    if (rule === "calmOrWarm" && ["direct_outspoken"].includes(bride.personality)) {
      reasons.push("Concern that a very outspoken manner may clash with family dynamics.");
    }
    if (rule === "businessOrProFamily" && !["Business Family", "Professional Family", "Entrepreneurial Family"].includes(bride.familyBackground)) {
      reasons.push("Preference for a more closely aligned family background.");
    }
    if (rule === "youngerBracket" && bride.age > 28) {
      reasons.push("Preference for a younger age bracket.");
    }
  });

  const accepted = reasons.length === 0;
  return {
    levelIdx: state.currentLevelIdx,
    levelTitle: lvl.title,
    groomName: lvl.groom.name,
    accepted,
    reasons
  };
}

function submitProposal() {
  const lvl = LEVELS[state.currentLevelIdx];
  const verdict = evaluateLevelProposal(lvl, state.bride);
  state.lastVerdict = verdict;
  state.lastSubmittedBride = { ...state.bride };

  const attemptNum = (state.attemptLogsByLevel[state.currentLevelIdx]?.length || 0) + 1;
  state.attemptLogsByLevel[state.currentLevelIdx].push({
    attempt: attemptNum,
    accepted: verdict.accepted,
    summary: verdict.accepted ? "Accepted" : verdict.reasons[0]
  });

  if (verdict.accepted) {
    if (!state.completedLevels.includes(state.currentLevelIdx)) {
      state.completedLevels.push(state.currentLevelIdx);
    }
    if (state.currentLevelIdx === state.unlockedLevelIdx && state.unlockedLevelIdx < LEVELS.length - 1) {
      state.unlockedLevelIdx += 1;
    }
  }

  showView("verdict");
}

function retryCurrentLevel() {
  state.builderStep = 0;
  showView("builder");
}

function advanceToNextLevel() {
  if (state.currentLevelIdx < LEVELS.length - 1) {
    state.currentLevelIdx += 1;
    state.builderStep = 0;
    showView("builder");
  } else {
    showView("levels");
  }
}

function renderVerdictView() {
  const v = state.lastVerdict;
  if (!v) return;

  const card = document.getElementById("verdictCard");
  const surname = v.groomName.split(" ").slice(-1)[0];

  card.innerHTML = `
    <div class="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#171526]/25 pb-4">
      <div>
        <p class="font-mono-spec text-xs font-bold uppercase text-[#2832C2]">
          Level 0${v.levelIdx + 1}: ${v.levelTitle} · ${v.groomName}
        </p>
        <h2 class="font-editorial text-2xl sm:text-3xl font-bold mt-1">
          ${v.accepted ? "Proposal Accepted" : "Proposal Declined"}
        </h2>
      </div>

      <span class="stamp-in px-4 py-1.5 rounded-lg border-[2.5px] font-display font-extrabold text-sm uppercase ${
        v.accepted
          ? "border-[#1B6B4A] text-[#1B6B4A] bg-[#E8F8F0]"
          : "border-[#E11D48] text-[#E11D48] bg-[#FDECEF]"
      }">
        ${v.accepted ? "Accepted" : "Declined"}
      </span>
    </div>

    <div class="font-editorial text-base sm:text-lg space-y-3 text-[#241F36]">
      <p>Dear Matchmaker,</p>
      <p>
        Thank you for sharing <strong>${state.brideName}</strong>'s profile for <strong>${v.groomName}</strong>.
        ${
          v.accepted
            ? `Our family would like to <strong>accept</strong> this proposal and take the next step.`
            : `After discussing with our family, we have decided not to proceed at this time.`
        }
      </p>
      ${
        !v.accepted
          ? `<ul class="list-disc pl-5 space-y-1 text-sm sm:text-base text-[#4B465E]">
              ${v.reasons.map((r) => `<li>${r}</li>`).join("")}
            </ul>`
          : ""
      }
      <p class="pt-1">Warm regards,<br/><strong>The ${surname} Family</strong></p>
    </div>
  `;

  const logs = state.attemptLogsByLevel[v.levelIdx] || [];
  document.getElementById("attemptLogList").innerHTML = logs
    .map(
      (item) => `
      <li class="p-2.5 rounded-lg bg-[#FFF8EE] border border-[#171526]/15 flex items-center justify-between gap-2">
        <span><strong>Attempt 0${item.attempt}:</strong> ${item.summary}</span>
        <span class="font-bold ${item.accepted ? "text-[#1B6B4A]" : "text-[#E11D48]"}">
          ${item.accepted ? "✓" : "✕"}
        </span>
      </li>`
    )
    .join("");

  const changesList = document.getElementById("changedLogList");
  if (state.changedAttributes.length === 0) {
    changesList.innerHTML = `<li class="text-[#5B5670]">No attributes edited since previous submission.</li>`;
  } else {
    changesList.innerHTML = state.changedAttributes
      .slice(-8)
      .reverse()
      .map(
        (c) => `
        <li class="p-2.5 rounded-lg bg-[#FFF8EE] border border-[#171526]/15">
          <strong>L${c.level} · ${c.field}:</strong> ${c.from} ➔ <strong>${c.to}</strong>
        </li>`
      )
      .join("");
  }

  document.getElementById("retrySameLevelBtn").classList.toggle("hidden", v.accepted);
  document.getElementById("advanceNextLevelBtn").classList.toggle("hidden", !v.accepted);
  document.getElementById("advanceNextLevelBtn").textContent = "Next Level ➔";
}

// -------------------------------------------------------------------
// 8. FINAL REFLECTION 
// -------------------------------------------------------------------
function renderReflectionView() {
  const allAttempts = Object.values(state.attemptLogsByLevel).flat();
  const totalAttempts = allAttempts.length;
  const rejections = allAttempts.filter((a) => !a.accepted).length;
  const uniqueFieldsChanged = new Set(state.changedAttributes.map((c) => c.field)).size;

  document.getElementById("reflectionStatsGrid").innerHTML = `
    <div class="p-4 rounded-xl bg-white border-[1.75px] border-[#171526]">
      <div class="text-2xl font-extrabold text-[#E11D48]">${rejections}</div>
      <div class="text-[11px] text-[#5B5670] mt-0.5">Proposals Rejected</div>
    </div>
    <div class="p-4 rounded-xl bg-white border-[1.75px] border-[#171526]">
      <div class="text-2xl font-extrabold text-[#2832C2]">${totalAttempts}</div>
      <div class="text-[11px] text-[#5B5670] mt-0.5">Attempts Submitted</div>
    </div>
    <div class="p-4 rounded-xl bg-white border-[1.75px] border-[#171526]">
      <div class="text-2xl font-extrabold text-[#FF1E6E]">${state.changedAttributes.length}</div>
      <div class="text-[11px] text-[#5B5670] mt-0.5">Attribute Edits</div>
    </div>
    <div class="p-4 rounded-xl bg-white border-[1.75px] border-[#171526]">
      <div class="text-2xl font-extrabold text-[#171526]">${uniqueFieldsChanged}</div>
      <div class="text-[11px] text-[#5B5670] mt-0.5">Areas Adjusted</div>
    </div>
  `;

  const listEl = document.getElementById("reflectionChangesList");
  if (state.changedAttributes.length === 0) {
    listEl.innerHTML = `<li class="text-[#5B5670]">No alterations recorded yet.</li>`;
  } else {
    listEl.innerHTML = state.changedAttributes
      .map(
        (c) => `<li>• <strong>Level ${c.level}</strong> — ${c.field}: "${c.from}" changed to "${c.to}"</li>`
      )
      .join("");
  }
}

function resetEntireGame() {
  state.currentLevelIdx = 0;
  state.unlockedLevelIdx = 0;
  state.completedLevels = [];
  state.builderStep = 0;
  state.bride = createDefaultBride();
  state.lastSubmittedBride = null;
  state.attemptLogsByLevel = { 0: [], 1: [], 2: [], 3: [], 4: [] };
  state.changedAttributes = [];
  state.lastVerdict = null;
  showView("levels");
}

window.addEventListener("DOMContentLoaded", () => {
  showStartScreen();
});