
const API_URL = "https://briefready-api-iota.vercel.app/analyze";

const briefInput = document.getElementById("briefInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const charCount = document.getElementById("charCount");
const errorMessage = document.getElementById("errorMessage");
const loadingMessage = document.getElementById("loadingMessage");
const resultsSection = document.getElementById("resultsSection");
const resultsContainer = document.getElementById("resultsContainer");
const copyBtn = document.getElementById("copyBtn");

let latestResults = null;

// Character counter
briefInput.addEventListener("input", () => {
    charCount.textContent = `${briefInput.value.length} / 8000`;
    errorMessage.textContent = "";
});

// Analyze button
analyzeBtn.addEventListener("click", analyzeBrief);

async function analyzeBrief() {
    const brief = briefInput.value.trim();

    errorMessage.textContent = "";
    resultsSection.hidden = true;

    if (brief.length < 20) {
        errorMessage.textContent =
            "Please enter a brief containing at least 20 characters.";
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";
    loadingMessage.hidden = false;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ brief })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Something went wrong.");
        }

        latestResults = data;
        displayResults(data);

        resultsSection.hidden = false;
        resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        errorMessage.textContent =
            error.message === "Failed to fetch"
                ? "Cannot connect to the backend. Make sure FastAPI is running."
                : error.message;
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Brief →";
        loadingMessage.hidden = true;
    }
}

// Display all five sections
function displayResults(data) {
    resultsContainer.innerHTML = "";

    addFindingSection("1. Confirmed Requirements", data.confirmed_requirements);
    addFindingSection("2. Vague Statements", data.vague_statements);
    addListSection("3. Missing Information", data.missing_information);
    addChecklistSection("4. Deliverables Checklist", data.deliverables_checklist);
    addQuestionsSection("5. Questions for the Client", data.client_questions);
}

// Safe HTML rendering
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


function highlightEvidence(start, end) {
    const briefInput = document.getElementById("briefInput");

    if (!briefInput || start == null || end == null) {
        return;
    }

    briefInput.focus();
    briefInput.setSelectionRange(start, end);

    briefInput.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Findings


function addFindingSection(title, items = []) {
    const card = document.createElement("div");
    card.className = "result-card";

    let html = `<h3>${escapeHTML(title)}</h3>`;

    if (!items.length) {
        html += "<p>No items identified.</p>";
    } else {
        items.forEach(item => {
            const location = item.evidence_location;
            const isVerified = Boolean(location);

            html += `
                <div class="result-item ${isVerified ? "verified-finding" : "unverified-finding"}">

                    <strong>${escapeHTML(item.statement)}</strong>

                    <p class="evidence">
                        Evidence: "${escapeHTML(item.evidence || "No verified quotation available.")}"
                    </p>

                    ${
                        isVerified
                            ? `
                                <p class="evidence-status">
                                    ✓ Exact quote found in original brief.
                                </p>

                                <button
                                    type="button"
                                    class="evidence-button"
                                    data-start="${location.start}"
                                    data-end="${location.end}">
                                    View in original brief
                                </button>
                            `
                            : `
                                <p class="status-warning">
                                    ⚠ UNVERIFIED — Supporting quotation not found.
                                    Client confirmation is required.
                                </p>
                            `
                    }

                    <p>${escapeHTML(item.explanation)}</p>

                    <small>
                        Quote matching verifies that the text exists;
                        review the interpretation separately.
                    </small>
                </div>`;
        });
    }

    card.innerHTML = html;

    card.querySelectorAll(".evidence-button").forEach(button => {
        button.addEventListener("click", () => {
            highlightEvidence(
                Number(button.dataset.start),
                Number(button.dataset.end)
            );
        });
    });

    resultsContainer.appendChild(card);
}



// Missing information
function addListSection(title, items = []) {
    const card = document.createElement("div");
    card.className = "result-card";

    let html = `<h3>${escapeHTML(title)}</h3>`;

    if (!items.length) {
        html += "<p>No missing information identified.</p>";
    } else {
        html += "<ul>";
        items.forEach(item => {
            html += `<li>${escapeHTML(item)}</li>`;
        });
        html += "</ul>";
    }

    card.innerHTML = html;
    resultsContainer.appendChild(card);
}

// Deliverables checklist


function addChecklistSection(title, items = []) {
    const card = document.createElement("div");
    card.className = "result-card";

    let html = `<h3>${escapeHTML(title)}</h3>`;

    items.forEach((item, index) => {
        const status = [
            "Explicitly requested",
            "Conditional — Needs Clarification",
            "Suggested"
        ].includes(item.status)
            ? item.status
            : "Suggested";

        const location = item.evidence_location;

        html += `
            <div class="result-item">
                <div class="deliverable-heading">
                    <input type="checkbox" class="deliverable-check">

                    <input
                        type="text"
                        class="editable-field"
                        value="${escapeHTML(item.title)}"
                        data-index="${index}"
                        data-field="title"
                        aria-label="Deliverable title">
                </div>

                <select
                    class="editable-field"
                    data-index="${index}"
                    data-field="status"
                    aria-label="Deliverable status">

                    <option value="Explicitly requested"
                        ${status === "Explicitly requested" ? "selected" : ""}>
                        Explicitly Requested
                    </option>

                    <option value="Conditional — Needs Clarification"
                        ${status === "Conditional — Needs Clarification" ? "selected" : ""}>
                        Conditional — Needs Clarification
                    </option>

                    <option value="Suggested"
                        ${status === "Suggested" ? "selected" : ""}>
                        Suggested — Needs Approval
                    </option>
                </select>

                <div class="status-warning"
                    data-warning-index="${index}" hidden>
                    <span>⚠</span>
                    Supporting evidence is required before confirming this deliverable.
                </div>

                <p class="evidence" data-evidence-index="${index}">
                    ${
                        item.evidence
                            ? `Evidence: "${escapeHTML(item.evidence)}"`
                            : "No direct evidence — client approval required."
                    }
                </p>

                ${
                    location
                        ? `
                            <p class="evidence-status">
                                ✓ Exact quote found in original brief.
                            </p>
                            <button
                                type="button"
                                class="evidence-button"
                                data-start="${location.start}"
                                data-end="${location.end}">
                                View in original brief
                            </button>
                        `
                        : status === "Suggested"
                            ? `
                                <p class="status-warning">
                                    ⚠ Not directly supported by the original brief.
                                    Client approval required.
                                </p>
                            `
                            : ""
                }

                <textarea
                    class="editable-field"
                    data-index="${index}"
                    data-field="explanation"
                    rows="2"
                    aria-label="Deliverable explanation">${escapeHTML(item.explanation)}</textarea>
            </div>`;
    });

    card.innerHTML = html;

    card.querySelectorAll(".evidence-button").forEach(button => {
        button.addEventListener("click", () => {
            highlightEvidence(
                Number(button.dataset.start),
                Number(button.dataset.end)
            );
        });
    });

    resultsContainer.appendChild(card);
}



// Update edited deliverables
function updateDeliverable(event) {
    const field = event.target.dataset.field;
    const index = Number(event.target.dataset.index);

    if (!field || !latestResults ||
        !latestResults.deliverables_checklist[index]) {
        return;
    }

    const item = latestResults.deliverables_checklist[index];

    const warning = resultsContainer.querySelector(
        `[data-warning-index="${index}"]`
    );

    if (field === "status") {
           if (
              event.target.value !== "Suggested" &&
              (!item.evidence || !item.evidence.trim())
            ){
            event.target.value = "Suggested";

            if (warning) warning.hidden = false;
            return;
        }

        item.status = event.target.value;

        if (warning) warning.hidden = true;
    } else {
        item[field] = event.target.value;
    }
}
// Handle edits to deliverable fields
resultsContainer.addEventListener("input", event => {
    if (event.target.matches(".editable-field")) {
        updateDeliverable(event);
    }
});

// Handle dropdown status changes
resultsContainer.addEventListener("change", event => {
    if (event.target.matches(".editable-field")) {
        updateDeliverable(event);
    }
});

// Client questions

function addQuestionsSection(title, items = []) {
    const card = document.createElement("div");
    card.className = "result-card";

    let html = `<h3>${escapeHTML(title)}</h3>`;

    if (!items.length) {
        html += "<p>No questions generated.</p>";
    } else {
        items.forEach(item => {
            const priority = ["High", "Medium", "Low"].includes(item.priority)
                ? item.priority
                : "Medium";

            html += `
                <div class="result-item question-item">
                    <div class="question-header">
                        <span class="priority ${priority}">
                            ${priority} Priority
                        </span>
                    </div>

                    <strong class="question-text">
                        ${escapeHTML(item.question)}
                    </strong>

                    <p class="question-reason">
                        ${escapeHTML(item.reason)}
                    </p>
                </div>`;
        });
    }

    card.innerHTML = html;
    resultsContainer.appendChild(card);
}


// Copy complete analysis, including user edits
copyBtn.addEventListener("click", async () => {
    if (!latestResults) return;

    const text = [
        "BRIEFREADY — BRIEF ANALYSIS",
        "",
        "CONFIRMED REQUIREMENTS",
        ...latestResults.confirmed_requirements.map(item =>
            `- ${item.statement}\n  Evidence: ${item.evidence}\n  Explanation: ${item.explanation}`
        ),
        "",
        "VAGUE STATEMENTS",
        ...latestResults.vague_statements.map(item =>
            `- ${item.statement}\n  Evidence: ${item.evidence}\n  Explanation: ${item.explanation}`
        ),
        "",
        "MISSING INFORMATION",
        ...latestResults.missing_information.map(item => `- ${item}`),
        "",
        "DELIVERABLES CHECKLIST",
        ...latestResults.deliverables_checklist.map(item =>
            `- [ ] ${item.title}\n  Status: ${item.status}\n  Evidence: ${item.evidence || "No direct evidence"}\n  Explanation: ${item.explanation}`
        ),
        "",
        "CLIENT QUESTIONS",
        ...latestResults.client_questions.map(item =>
            `- [${item.priority}] ${item.question}\n  Reason: ${item.reason}`
        )
    ].join("\n");

    try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
            copyBtn.textContent = "Copy Results";
        }, 2000);
    } catch {
        copyBtn.textContent = "Copy failed";
    }
});
