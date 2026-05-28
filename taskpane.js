const FLOW_URL = "https://59065d00b8f4e35a80c5c370b1065b.0d.environment.api.powerplatform.com:443/powerautomate/automations/direct/workflows/dbf88c2dc101475a8ea6fb15b8a6f77b/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=72zxGhJ8IPHicZy1u85x_FzkYda4JaJUiC6lMzTb0C8";
const GROUP_ID = "8d26c924-8328-4bc7-b1ea-ca3ab3f2fb07";
const ASSIGNEE_USER_ID = "bd23b2b9-1281-48f7-b0fe-3557ea5fcd95";

const LABEL_TO_CATEGORY = {
  "Pink": "category1",
  "Recordings": "category2",
  "Trainings": "category3",
  "Green": "category4",
  "Instruction Guides": "category5",
  "Purple": "category6",
  "Bronze": "category7",
  "Lime": "category8",
  "Aqua": "category9",
  "Gray": "category10",
  "Silver": "category11",
  "Brown": "category12",
  "Check in": "category13",
  "Process Improvement": "category14",
  "Peach": "category15",
  "Marigold": "category16",
  "Light green": "category17",
  "Comprac": "category18",
  "OLT Conversion": "category19",
  "Ideas": "category20",
  "Resource Conversion": "category21",
  "Curriculum": "category22",
  "Misc": "category23",
  "On hold": "category24",
  "Dark gray": "category25"
};

const EMPTY_APPLIED_CATEGORIES = {
  category1: false, category2: false, category3: false, category4: false, category5: false,
  category6: false, category7: false, category8: false, category9: false, category10: false,
  category11: false, category12: false, category13: false, category14: false, category15: false,
  category16: false, category17: false, category18: false, category19: false, category20: false,
  category21: false, category22: false, category23: false, category24: false, category25: false
};

const PLAN_BUCKETS = {
  "Banking and Settlements Pod": {
    planId: "DcgMmSdYN0qKOSoxd9b2vGQAEUqD",
    buckets: {
      "On hold": "DeUyQvA0vkiI8IorwTTAimQAJvna",
      "Instruction Guides": "JDTfrc4YNEeKTWRWJx_48WQALxH0",
      "Trainings": "3KYNBOasqUmCS2s3cATHRWQAOWct",
      "Recordings": "mOwPxUgfHU2BLxsYx2h0yGQAKY5p",
      "Misc": "qwVzNgE530GrUUZIWPB4HmQABcd8"
    }
  },
  "Financial Accounting Pod": {
    planId: "He9wo9OMn06FYzi0csbpPWQACY3o",
    buckets: {
      "On hold": "BJabhLwY-Ei1pvbiajllMmQAMpLz",
      "Instruction Guides": "sBEhxhzpCk6zhXg1E1NDGGQAM2EM",
      "Trainings": "LflKf_MocEyOUL9sH8yo82QAIHQe",
      "Recordings": "y81YivJBUkyrGsH-wZssumQAC90k",
      "Misc": "JfEPzHuK0kGGFmc7iRGAdGQAL2pZ"
    }
  },
  "Gifts and Endowments Pod": {
    planId: "IxoyyC0G30G6fFV-GNgxm2QADTkM",
    buckets: {
      "On hold": "yyS_jpXo-Eq-41OK2W9Pv2QAHry4",
      "Instruction Guides": "dYeX8EoHw0W6WZbS2-GE_mQAI5PA",
      "Trainings": "fyr_HcBuY0GgC8LXj-SquWQAJqi6",
      "Recordings": "G5HNsaD0AU2Ef8iBD6jacGQANQqn",
      "Misc": "qsJVB3fJZUiXbNYf4BYYG2QANHrp"
    }
  },
  "Business Assets Pod": {
    planId: "PrilggtF5ki-3rk80GPtXGQACMGm",
    buckets: {
      "On hold": "JRiyjDN5oESvosi3Y47aFmQADt_m",
      "Instruction Guides": "aMIIfbzrek-D0SPQnum3wmQAJ98v",
      "Trainings": "X96hbe5eHkyxnr14QKczMmQAFi9T",
      "Recordings": "Wsl-nl4p60-bOZMjHUBSLWQAF1wS",
      "Misc": "qwza_fyZN0CkeGpQZWk-yWQAHiB4"
    }
  },
  "Expenses Pod": {
    planId: "XV65T4E-yk6mTwkkVCqPYGQAGdGa",
    buckets: {
      "On hold": "WppoCk6jUEeduZzxo7DUS2QALpPp",
      "Instruction Guides": "D90rW417Kk6WRu3z-8bNHGQABi7z",
      "Trainings": "nfLOEjvvQUKkes8dzW-JbmQAOyzz",
      "Recordings": "XUOJ16Q5C0G2tAdLFQOLMmQAFg2k",
      "Misc": "zo_k9fjNuE-oqVrX2gsPomQAN2H9"
    }
  },
  "Projects Pod": {
    planId: "s484yNkFCUyu2bhncQt4GWQAElhl",
    buckets: {
      "On hold": "Ml21wysjuk-b2nzlu1UGKWQANayt",
      "Instruction Guides": "Mf9KqfDHEUOQR6roCJup3GQAJS75",
      "Trainings": "Um72E76Ou02iwo_Vyys1H2QABF58",
      "Recordings": "9r3wkfV-TkqEjgbCZKwWBmQANCRq",
      "Misc": "m79AFGoOVEKETG5C1md6jWQAL8uN"
    }
  },
  "ADA": {
    planId: "vG1DTxQGgES4PFBmUzxiJGQADTxo",
    buckets: {
      "On hold": "im228rrpq0WRnJwKDp9fumQANmZo",
      "Process Improvement": "0WgX0G4hg0-2hLh5vxkfoWQAKop_",
      "Curriculum": "Ynlz7Q6crkmsIWvV1BzMoGQAJnD4",
      "Resource Conversion": "0tTLzifouEO2u2d309QTomQAMnwb",
      "OLT Conversion": "BtxYxYpUd0mTLhxBsGOwv2QAIClb",
      "Misc": "-AMksdudDUqXy29DrFClNGQABbAO"
    }
  },
  "Brady Personal": {
    planId: "ySWBbboGjk-nHrQeFrfeKWQACbZO",
    buckets: {
      "On hold": "waE9RcusMUWIs2GveIteiGQADMPd",
      "Ideas": "AsuBnlvWl0m0E6vq1eSDD2QALB0m",
      "Check in": "BJNMiTYZJUKomnbGA1qfoWQAEk9r",
      "Comprac": "vO40fbaiGkKj_sOhr25vEGQAGfr8",
      "Misc": "uITGzy4owkWC-SiH1iQGnGQAI-4M"
    }
  }
};

async function getActiveTabInfo() {
  return new Promise((resolve) => {
    Word.run(async (context) => {
      const selection = context.document.getSelection();
      selection.load("text");
      await context.sync();

      let sourceUrl = "";
      try {
        const props = await new Promise((res) => {
          Office.context.document.getFilePropertiesAsync((result) => res(result));
        });
        sourceUrl = props.value.url || "";
      } catch (e) {
        sourceUrl = "";
      }

      resolve({
        titleMode: "selection",
        selectedText: selection.text || "",
        pageTitle: Office.context.document.title || "",
        sourceUrl: sourceUrl
      });
    });
  });
}

function toIsoOrNull(value) {
  if (!value) return null;
  const d = new Date(value);
  return isNaN(d.getTime()) ? null : d.toISOString();
}

function toLocalDateTimeInputValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function setDefaultDates() {
  const now = new Date();
  const defaultValue = toLocalDateTimeInputValue(now);
  document.getElementById("startDate").value = defaultValue;
  document.getElementById("dueDate").value = defaultValue;
}

function getSelectedLabels() {
  return Array.from(document.querySelectorAll("#labelsMenu input[type='checkbox']:checked")).map(cb => cb.value);
}

function renderSelectedLabels() {
  const selected = getSelectedLabels();
  const container = document.getElementById("selectedLabels");
  const toggle = document.getElementById("labelsToggle");

  if (!selected.length) {
    container.innerHTML = "";
    toggle.textContent = "Select labels";
    return;
  }

  toggle.textContent = `${selected.length} label${selected.length === 1 ? "" : "s"} selected`;
  container.innerHTML = selected.map(label => `<span class="label-chip">${label}</span>`).join("");
}

function autoSelectBucketLabel(bucketName) {
  const normalizedBucket = (bucketName || "").toLowerCase();

  document.querySelectorAll("#labelsMenu input[type='checkbox']").forEach(cb => {
    if (cb.value.toLowerCase() === normalizedBucket) {
      cb.checked = true;
    }
  });

  renderSelectedLabels();
}

function getAppliedCategoriesFromSelection() {
  const applied = { ...EMPTY_APPLIED_CATEGORIES };
  const selectedLabels = getSelectedLabels();

  selectedLabels.forEach(label => {
    const category = LABEL_TO_CATEGORY[label];
    if (category) {
      applied[category] = true;
    }
  });

  return applied;
}

function populatePlans() {
  const planSelect = document.getElementById("plan");
  planSelect.innerHTML = '<option value="">Select a plan</option>';

  Object.keys(PLAN_BUCKETS).forEach(planName => {
    const option = document.createElement("option");
    option.value = planName;
    option.textContent = planName;
    planSelect.appendChild(option);
  });
}

function populateBuckets(planName) {
  const bucketSelect = document.getElementById("bucket");
  bucketSelect.innerHTML = '<option value="">Select a bucket</option>';

  if (!planName || !PLAN_BUCKETS[planName]) return;

  Object.keys(PLAN_BUCKETS[planName].buckets).forEach(bucketName => {
    const option = document.createElement("option");
    option.value = bucketName;
    option.textContent = bucketName;
    bucketSelect.appendChild(option);
  });
}

function resolveInitialTitle(info) {
  if (info.titleMode === "page") {
    return info.pageTitle || info.selectedText || "";
  }
  return info.selectedText || info.pageTitle || "";
}

function resolveInitialNotes(info) {
  if (info.titleMode === "page" && info.selectedText) {
    return info.selectedText;
  }
  return "";
}

async function preloadForm() {
  populatePlans();
  setDefaultDates();

  const info = await getActiveTabInfo();
  document.getElementById("title").value = resolveInitialTitle(info);
  document.getElementById("notes").value = resolveInitialNotes(info);
  document.getElementById("status").textContent = info.sourceUrl || "";
  window.currentTabInfo = info;

  document.getElementById("plan").addEventListener("change", (e) => {
    populateBuckets(e.target.value);
  });

  document.getElementById("bucket").addEventListener("change", (e) => {
    autoSelectBucketLabel(e.target.value);
  });

  document.getElementById("labelsToggle").addEventListener("click", () => {
    document.getElementById("labelsDropdown").classList.toggle("open");
  });

  document.querySelectorAll("#labelsMenu input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", renderSelectedLabels);
  });

  document.addEventListener("click", (e) => {
    const dropdown = document.getElementById("labelsDropdown");
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
    }
  });

  renderSelectedLabels();
}

async function submitTask() {
  const status = document.getElementById("status");
  status.textContent = "Creating task...";

  const info = window.currentTabInfo || await getActiveTabInfo();
  const planName = document.getElementById("plan").value;
  const bucketName = document.getElementById("bucket").value;

  if (!planName || !PLAN_BUCKETS[planName]) {
    status.textContent = "Plan is required.";
    return;
  }

  if (!bucketName || !PLAN_BUCKETS[planName].buckets[bucketName]) {
    status.textContent = "Bucket is required.";
    return;
  }

  const payload = {
    selectedText: document.getElementById("title").value.trim(),
    pageTitle: info.pageTitle,
    sourceUrl: info.sourceUrl,
    sourceType: info.sourceUrl.startsWith("file://") ? "file" : "web",
    planName,
    planId: PLAN_BUCKETS[planName].planId,
    bucketName,
    bucketId: PLAN_BUCKETS[planName].buckets[bucketName],
    assigneeUserId: ASSIGNEE_USER_ID,
    groupId: GROUP_ID,
    notes: document.getElementById("notes").value.trim(),
    startDate: toIsoOrNull(document.getElementById("startDate").value),
    dueDate: toIsoOrNull(document.getElementById("dueDate").value),
    appliedCategories: getAppliedCategoriesFromSelection(),
    references: info.sourceUrl ? [
      {
        alias: info.pageTitle || "Link to source",
        resourceLink: info.sourceUrl,
        type: "Other"
      }
    ] : []
  };

  try {
    const response = await fetch(FLOW_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `HTTP ${response.status}`);
    }

    const result = await response.json().catch(() => ({}));
    status.textContent = `Task created successfully${result.taskId ? ` (${result.taskId})` : ""}.`;
  } catch (err) {
    status.textContent = `Error: ${err.message}`;
  }
}

Office.onReady(() => {
  preloadForm();
  document.getElementById("createTask").addEventListener("click", submitTask);
});