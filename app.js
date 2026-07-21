// ML Learning Checklist Roadmap Data
const ROADMAP_DATA = [
    {
        id: 1,
        title: "Python for Data Science (Revision)",
        stars: "",
        topics: [
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Basic Statistics"
        ]
    },
    {
        id: 2,
        title: "Data Preprocessing",
        stars: "⭐⭐⭐⭐⭐",
        topics: [
            "Reading datasets",
            "Handling missing values",
            "Removing duplicates",
            "Handling outliers",
            "Data types",
            "Label Encoding",
            "One-Hot Encoding",
            "Feature Scaling",
            "StandardScaler",
            "MinMaxScaler",
            "Train-Test Split"
        ]
    },
    {
        id: 3,
        title: "Exploratory Data Analysis",
        stars: "⭐⭐⭐⭐⭐",
        topics: [
            "Histograms",
            "Boxplots",
            "Scatter plots",
            "Correlation Matrix",
            "Heatmaps",
            "Class distribution",
            "Feature distributions",
            "Relationships between variables",
            "Which features influence landslides the most?"
        ]
    },
    {
        id: 4,
        title: "Feature Engineering",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "Creating new features",
            "Feature transformation",
            "Binning",
            "Interaction features",
            "Log transformation"
        ]
    },
    {
        id: 5,
        title: "Feature Selection",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "Correlation-based selection",
            "Recursive Feature Elimination (RFE)",
            "Mutual Information",
            "Random Forest Feature Importance"
        ]
    },
    {
        id: 6,
        title: "Machine Learning Algorithms",
        stars: "⭐⭐⭐⭐⭐",
        topics: [
            "Logistic Regression",
            "Decision Tree",
            "Random Forest",
            "Support Vector Machine (SVM)",
            "K-Nearest Neighbors (KNN)",
            "Naive Bayes",
            "Gradient Boosting",
            "XGBoost",
            "LightGBM",
            "CatBoost"
        ]
    },
    {
        id: 7,
        title: "Model Evaluation",
        stars: "⭐⭐⭐⭐⭐",
        topics: [
            "Confusion Matrix",
            "Accuracy",
            "Precision",
            "Recall",
            "F1 Score",
            "ROC Curve",
            "ROC-AUC",
            "Precision-Recall Curve"
        ]
    },
    {
        id: 8,
        title: "Cross Validation",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "K-Fold Cross Validation",
            "Stratified K-Fold"
        ]
    },
    {
        id: 9,
        title: "Hyperparameter Tuning",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "GridSearchCV",
            "RandomizedSearchCV"
        ]
    },
    {
        id: 10,
        title: "Handling Imbalanced Data",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "SMOTE",
            "Class Weights",
            "Stratified Sampling"
        ]
    },
    {
        id: 11,
        title: "Model Explainability",
        stars: "⭐⭐⭐⭐☆",
        topics: [
            "Feature Importance",
            "SHAP",
            "LIME (Optional)"
        ]
    },
    {
        id: 12,
        title: "Saving the Model",
        stars: "⭐⭐⭐",
        topics: [
            "joblib",
            "pickle"
        ]
    },
    {
        id: 13,
        title: "Deployment (Optional)",
        stars: "",
        topics: [
            "Streamlit",
            "Loading Saved Models",
            "Prediction Interface"
        ]
    }
];

// App State
let checklistState = {};
let expandedPhases = {};

// LocalStorage Keys
const STORAGE_CHECKLIST_KEY = "ml_learning_checklist_progress";
const STORAGE_EXPANDED_KEY = "ml_learning_checklist_expanded";

// DOM Elements
const phasesContainer = document.getElementById("phases-container");
const overallPercentage = document.getElementById("overall-percentage");
const completedCountEl = document.getElementById("completed-count");
const remainingCountEl = document.getElementById("remaining-count");
const overallProgressBar = document.getElementById("overall-progress-bar");
const expandAllBtn = document.getElementById("expand-all-btn");
const collapseAllBtn = document.getElementById("collapse-all-btn");
const resetBtn = document.getElementById("reset-checklist-btn");

// Initialize application state
function init() {
    loadState();
    renderPhases();
    updateDashboard();
    
    // Set up control listeners
    expandAllBtn.addEventListener("click", () => setAllPhasesExpanded(true));
    collapseAllBtn.addEventListener("click", () => setAllPhasesExpanded(false));
    resetBtn.addEventListener("click", confirmAndResetChecklist);
}

// Load state from localStorage
function loadState() {
    const savedChecklist = localStorage.getItem(STORAGE_CHECKLIST_KEY);
    const savedExpanded = localStorage.getItem(STORAGE_EXPANDED_KEY);
    
    if (savedChecklist) {
        checklistState = JSON.parse(savedChecklist);
    } else {
        // Initialize empty state
        ROADMAP_DATA.forEach(phase => {
            phase.topics.forEach((topic, index) => {
                const key = getTopicKey(phase.id, index);
                checklistState[key] = false;
            });
        });
        saveChecklistState();
    }
    
    if (savedExpanded) {
        expandedPhases = JSON.parse(savedExpanded);
    } else {
        // By default, expand phase 1, collapse others
        ROADMAP_DATA.forEach(phase => {
            expandedPhases[phase.id] = (phase.id === 1);
        });
        saveExpandedState();
    }
}

// Save states to localStorage
function saveChecklistState() {
    localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(checklistState));
}

function saveExpandedState() {
    localStorage.setItem(STORAGE_EXPANDED_KEY, JSON.stringify(expandedPhases));
}

// Helper to generate a unique key for each topic checkbox
function getTopicKey(phaseId, topicIndex) {
    return `phase-${phaseId}-topic-${topicIndex}`;
}

// Dynamically generate the phases accordions in DOM
function renderPhases() {
    phasesContainer.innerHTML = "";
    
    ROADMAP_DATA.forEach(phase => {
        const totalTopics = phase.topics.length;
        const completedTopics = phase.topics.filter((_, idx) => checklistState[getTopicKey(phase.id, idx)]).length;
        const isPhaseCompleted = (completedTopics === totalTopics);
        const isExpanded = expandedPhases[phase.id];
        
        // Create card element
        const card = document.createElement("section");
        card.className = `phase-card glass-panel ${isExpanded ? 'expanded' : ''} ${isPhaseCompleted ? 'phase-completed' : ''}`;
        card.id = `phase-card-${phase.id}`;
        
        // Construct stars HTML if any exist
        const starsHTML = phase.stars ? `<span class="phase-stars">${phase.stars}</span>` : "";
        
        // Construct mini progress bar percent
        const percent = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;
        
        // Build the card inner HTML
        card.innerHTML = `
            <div class="phase-header" onclick="togglePhase(${phase.id})">
                <div class="phase-title-group">
                    <span class="phase-number">Phase ${phase.id}</span>
                    <div class="phase-title-wrapper">
                        <h2 class="phase-title">${phase.title}</h2>
                        ${starsHTML}
                    </div>
                </div>
                <div class="phase-stats">
                    <span class="phase-progress-fraction" id="fraction-${phase.id}">
                        ${completedTopics}/${totalTopics}
                    </span>
                    <div class="phase-progress-mini-track">
                        <div class="phase-progress-mini-fill" id="mini-progress-${phase.id}" style="width: ${percent}%"></div>
                    </div>
                    <svg class="chevron-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
            </div>
            <div class="phase-content-wrapper">
                <div class="phase-content">
                    <ul class="topics-list">
                        ${phase.topics.map((topic, index) => {
                            const key = getTopicKey(phase.id, index);
                            const isChecked = checklistState[key] ? "checked" : "";
                            const itemClass = checklistState[key] ? "topic-item completed-item" : "topic-item";
                            return `
                                <li class="${itemClass}" onclick="toggleTopic(event, ${phase.id}, ${index})">
                                    <div class="checkbox-container">
                                        <input type="checkbox" id="check-${key}" class="topic-checkbox" ${isChecked}>
                                        <div class="custom-checkmark">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        </div>
                                    </div>
                                    <span class="topic-name" id="name-${key}">${topic}</span>
                                </li>
                            `;
                        }).join("")}
                    </ul>
                </div>
            </div>
        `;
        
        phasesContainer.appendChild(card);
    });
}

// Collapses or expands a specific phase card
window.togglePhase = function(phaseId) {
    const card = document.getElementById(`phase-card-${phaseId}`);
    if (!card) return;
    
    const isExpanded = card.classList.contains("expanded");
    if (isExpanded) {
        card.classList.remove("expanded");
        expandedPhases[phaseId] = false;
    } else {
        card.classList.add("expanded");
        expandedPhases[phaseId] = true;
    }
    saveExpandedState();
};

// Collapses or expands all cards simultaneously
function setAllPhasesExpanded(expand) {
    ROADMAP_DATA.forEach(phase => {
        const card = document.getElementById(`phase-card-${phase.id}`);
        if (!card) return;
        
        if (expand) {
            card.classList.add("expanded");
            expandedPhases[phase.id] = true;
        } else {
            card.classList.remove("expanded");
            expandedPhases[phase.id] = false;
        }
    });
    saveExpandedState();
}

// Toggles checklist check value of a topic
window.toggleTopic = function(event, phaseId, topicIndex) {
    const key = getTopicKey(phaseId, topicIndex);
    const checkbox = document.getElementById(`check-${key}`);
    if (!checkbox) return;
    
    const target = event.target;
    let newState;
    
    if (target.type === 'checkbox') {
        // Checkbox has already been toggled by the browser's native click behavior
        newState = checkbox.checked;
    } else {
        // Toggle checkbox state manually
        newState = !checkbox.checked;
        checkbox.checked = newState;
    }
    
    checklistState[key] = newState;
    
    // Update styling class on parent item
    const listItem = checkbox.closest(".topic-item");
    if (listItem) {
        if (newState) {
            listItem.classList.add("completed-item");
        } else {
            listItem.classList.remove("completed-item");
        }
    }
    
    saveChecklistState();
    
    // Refresh calculations for current phase and dashboard
    updatePhaseProgress(phaseId);
    updateDashboard();
};

// Recalculates individual Phase stats
function updatePhaseProgress(phaseId) {
    const phase = ROADMAP_DATA.find(p => p.id === phaseId);
    if (!phase) return;
    
    const total = phase.topics.length;
    const completed = phase.topics.filter((_, idx) => checklistState[getTopicKey(phaseId, idx)]).length;
    
    // Update fraction label
    const fractionLabel = document.getElementById(`fraction-${phaseId}`);
    if (fractionLabel) {
        fractionLabel.textContent = `${completed}/${total}`;
    }
    
    // Update mini progress bar fill width
    const fillBar = document.getElementById(`mini-progress-${phaseId}`);
    if (fillBar) {
        const percent = total > 0 ? (completed / total) * 100 : 0;
        fillBar.style.width = `${percent}%`;
    }
    
    // Toggle overall Phase completion style card border/background
    const card = document.getElementById(`phase-card-${phaseId}`);
    if (card) {
        if (completed === total) {
            card.classList.add("phase-completed");
        } else {
            card.classList.remove("phase-completed");
        }
    }
}

// Recalculates overall stats for dashboard
function updateDashboard() {
    let totalTopicsCount = 0;
    let completedTopicsCount = 0;
    
    ROADMAP_DATA.forEach(phase => {
        phase.topics.forEach((_, idx) => {
            totalTopicsCount++;
            if (checklistState[getTopicKey(phase.id, idx)]) {
                completedTopicsCount++;
            }
        });
    });
    
    const remainingTopicsCount = totalTopicsCount - completedTopicsCount;
    const overallPercent = totalTopicsCount > 0 ? Math.round((completedTopicsCount / totalTopicsCount) * 100) : 0;
    
    // Animate overall percentage text counter
    animateNumber(overallPercentage, parseInt(overallPercentage.textContent) || 0, overallPercent, "%");
    
    // Update raw counters
    completedCountEl.textContent = completedTopicsCount;
    remainingCountEl.textContent = remainingTopicsCount;
    
    // Update overall progress bar fill width
    overallProgressBar.style.width = `${overallPercent}%`;
}

// Visual smooth counting up/down number animation
function animateNumber(element, start, end, suffix = "") {
    if (start === end) {
        element.textContent = `${end}${suffix}`;
        return;
    }
    
    const duration = 250; // ms
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Quadratic ease-out formula
        const easeProgress = progress * (2 - progress);
        
        const currentValue = Math.round(start + easeProgress * (end - start));
        element.textContent = `${currentValue}${suffix}`;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = `${end}${suffix}`;
        }
    }
    
    requestAnimationFrame(update);
}

// Confirm and Reset checklist
function confirmAndResetChecklist() {
    const confirmation = confirm("Are you sure you want to reset your checklist progress? This cannot be undone.");
    if (!confirmation) return;
    
    // Reset state values to false
    Object.keys(checklistState).forEach(key => {
        checklistState[key] = false;
    });
    saveChecklistState();
    
    // Refresh view and calculations
    ROADMAP_DATA.forEach(phase => {
        updatePhaseProgress(phase.id);
        
        // Reset checkbox states visually in DOM
        phase.topics.forEach((_, idx) => {
            const key = getTopicKey(phase.id, idx);
            const checkbox = document.getElementById(`check-${key}`);
            if (checkbox) checkbox.checked = false;
            
            const checkboxInput = document.getElementById(`check-${key}`);
            if (checkboxInput) {
                const listItem = checkboxInput.closest(".topic-item");
                if (listItem) listItem.classList.remove("completed-item");
            }
        });
    });
    
    updateDashboard();
}

// Launch app
init();
