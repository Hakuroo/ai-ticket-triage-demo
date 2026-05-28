const sampleRequests = {
  landing:
    "Can we get a quick landing page hero for the new fictional product push? Need headline copy, a CTA, desktop and mobile version, and maybe QA before it goes live next Friday. We have some images but not sure if the brand guidelines are final.",
  social:
    "Need social campaign assets for a fictional launch. Maybe banners, story format, feed posts, and short captions. Deadline is this week. Assets are still being gathered and the exact sizes are not confirmed yet.",
  urgent:
    "Urgent: client wants revisions today on the existing hero and banners. Please update copy, swap the image assets, check the CTA, and make sure mobile still works. Brand file should be in Figma but confirm before sending.",
};

const requestInput = document.querySelector("#request-input");
const analyzeButton = document.querySelector("#analyze-button");
const copyButton = document.querySelector("#copy-button");
const ticketOutput = document.querySelector("#ticket-output");
const summaryOutput = document.querySelector("#summary-output");
const sampleButtons = document.querySelectorAll("[data-sample]");
const qaInputs = document.querySelectorAll("[data-qa]");

let currentTicketText = "";

function hasAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function detectTaskType(text) {
  if (hasAny(text, ["revision", "revise", "update", "change", "swap", "fix"])) {
    return "Revision";
  }

  if (hasAny(text, ["landing", "hero", "web page", "webpage", "site", "page"])) {
    return "Landing Page";
  }

  if (hasAny(text, ["social", "banner", "story", "feed", "post", "campaign asset"])) {
    return "Social Assets";
  }

  if (hasAny(text, ["email", "newsletter", "edm"])) {
    return "Email";
  }

  return "General Design Request";
}

function detectPriority(text) {
  if (hasAny(text, ["urgent", "asap", "today", "eod", "immediately", "right away"])) {
    return "Urgent";
  }

  if (hasAny(text, ["tomorrow", "this week", "next friday", "launch", "client review"])) {
    return "High";
  }

  if (hasAny(text, ["no rush", "when possible", "low priority"])) {
    return "Low";
  }

  return "Medium";
}

function detectDeliverables(text, taskType) {
  const deliverables = [];

  if (hasAny(text, ["banner", "banners", "display"])) {
    deliverables.push("banners");
  }

  if (hasAny(text, ["landing", "hero", "web page", "webpage"])) {
    deliverables.push("landing hero");
  }

  if (hasAny(text, ["copy", "headline", "caption", "text", "cta"])) {
    deliverables.push("copy");
  }

  if (hasAny(text, ["mobile", "responsive", "desktop"])) {
    deliverables.push("mobile version");
  }

  if (hasAny(text, ["asset", "assets", "image", "images", "logo", "figma", "photo"])) {
    deliverables.push("assets");
  }

  if (hasAny(text, ["qa", "review", "check", "test"])) {
    deliverables.push("QA review");
  }

  if (deliverables.length === 0 && taskType === "Email") {
    deliverables.push("email layout", "copy", "QA review");
  }

  if (deliverables.length === 0) {
    deliverables.push("creative production asset", "QA review");
  }

  return [...new Set(deliverables)];
}

function detectTools(text, taskType, deliverables) {
  const tools = new Set(["Figma", "Jira/Notion"]);

  if (deliverables.includes("copy") || hasAny(text, ["brief", "copy", "caption", "headline"])) {
    tools.add("ChatGPT");
    tools.add("Claude");
  }

  if (taskType === "Landing Page" || taskType === "Email" || deliverables.includes("mobile version")) {
    tools.add("HTML/CSS");
    tools.add("Cursor");
  }

  if (taskType === "Revision") {
    tools.add("Claude");
    tools.add("Figma");
  }

  return [...tools];
}

function detectRisks(text) {
  const risks = [];
  const hasDeadline = hasAny(text, [
    "today",
    "tomorrow",
    "eod",
    "this week",
    "next friday",
    "deadline",
    "launch",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
  ]);
  const hasAssets = hasAny(text, ["asset", "assets", "image", "images", "logo", "figma", "photo", "provided"]);
  const hasBrand = hasAny(text, ["brand", "guideline", "guidelines", "style guide", "brand file"]);
  const hasFormat = hasAny(text, [
    "mobile",
    "desktop",
    "responsive",
    "banner",
    "story",
    "feed",
    "1080",
    "1920",
    "html",
    "email",
    "page",
    "hero",
  ]);

  if (!hasDeadline) {
    risks.push("unclear deadline");
  }

  if (!hasAssets) {
    risks.push("missing assets");
  }

  if (!hasBrand) {
    risks.push("missing brand guidelines");
  }

  if (!hasFormat) {
    risks.push("unclear format");
  }

  return risks.length > 0 ? risks : ["no major intake risks detected"];
}

function getRecommendedNextStep(risks, priority) {
  const blockingRisks = risks.filter((risk) => risk !== "no major intake risks detected");

  if (priority === "Urgent" && blockingRisks.length > 0) {
    return "Confirm blockers immediately, then move the ticket into urgent production review.";
  }

  if (blockingRisks.length > 0) {
    return `Clarify ${blockingRisks.join(", ")} before production starts.`;
  }

  return "Assign owner and move the ticket into production.";
}

function getSuggestedOwner(taskType) {
  if (taskType === "Landing Page" || taskType === "Email") {
    return "Creative Technologist / Front-end support";
  }

  if (taskType === "Revision") {
    return "Production Designer + QA reviewer";
  }

  if (taskType === "Social Assets") {
    return "Designer / Creative production support";
  }

  return "Design Ops support";
}

function getDeadlineNote(priority, risks) {
  if (risks.includes("unclear deadline")) {
    return "Deadline needs confirmation before production commitment.";
  }

  if (priority === "Urgent") {
    return "Urgent timing detected. Confirm same-day review owner.";
  }

  return "Timing mentioned in request. Confirm exact delivery date in ticket comments.";
}

function buildTicket(analysis, originalRequest) {
  const deliverables = analysis.deliverables.map((item) => `- ${item}`).join("\n");
  const tools = analysis.tools.map((item) => `- ${item}`).join("\n");
  const risks = analysis.risks.map((item) => `- ${item}`).join("\n");

  return `Title
${analysis.taskType}: ${analysis.primaryDeliverable}

Context
${originalRequest.trim()}

Objective
Turn the messy creative request into a clear production task with defined deliverables, owner, risks, and QA expectations.

Deliverables
${deliverables}

Priority
${analysis.priority}

Suggested owner
${analysis.owner}

Deadline / timing note
${analysis.deadlineNote}

Acceptance criteria
- Request has been clarified before production starts.
- Deliverables match the confirmed scope.
- Required assets and brand guidelines are available or flagged as blockers.
- Output is reviewed against the requested format.
- Final human review is completed before delivery.

QA checklist
- Brief clarified.
- Deliverables listed.
- Deadline confirmed.
- Brand guidelines checked.
- Assets available.
- Mobile/responsive needs reviewed when relevant.
- Final human review required.

AI support suggestions
${tools}

Risks / missing information
${risks}

Recommended next step
${analysis.nextStep}

Status
Draft / Needs triage`;
}

function updateQaChecklist(analysis) {
  const riskSet = new Set(analysis.risks);

  qaInputs.forEach((input) => {
    const key = input.dataset.qa;

    input.checked =
      (key === "brief" && !riskSet.has("unclear format")) ||
      (key === "deliverables" && analysis.deliverables.length > 0) ||
      (key === "deadline" && !riskSet.has("unclear deadline")) ||
      (key === "brand" && !riskSet.has("missing brand guidelines")) ||
      (key === "assets" && !riskSet.has("missing assets")) ||
      (key === "mobile" && analysis.deliverables.includes("mobile version")) ||
      key === "human";
  });
}

function updateSummary(analysis) {
  const riskText =
    analysis.risks[0] === "no major intake risks detected"
      ? "No major intake risks were detected."
      : `Needs clarification: ${analysis.risks.join(", ")}.`;

  summaryOutput.textContent =
    `${analysis.taskType} request detected with ${analysis.priority.toLowerCase()} priority. ` +
    `${riskText} Recommended move: ${analysis.nextStep}`;
}

function analyzeRequest() {
  const originalRequest = requestInput.value;
  const normalizedText = originalRequest.toLowerCase();

  if (!originalRequest.trim()) {
    ticketOutput.textContent = "Paste or load a request before analyzing.";
    summaryOutput.textContent = "No request analyzed yet.";
    return;
  }

  const taskType = detectTaskType(normalizedText);
  const priority = detectPriority(normalizedText);
  const deliverables = detectDeliverables(normalizedText, taskType);
  const tools = detectTools(normalizedText, taskType, deliverables);
  const risks = detectRisks(normalizedText);
  const nextStep = getRecommendedNextStep(risks, priority);

  const analysis = {
    taskType,
    priority,
    deliverables,
    tools,
    risks,
    nextStep,
    owner: getSuggestedOwner(taskType),
    deadlineNote: getDeadlineNote(priority, risks),
    primaryDeliverable: deliverables[0],
  };

  currentTicketText = buildTicket(analysis, originalRequest);
  ticketOutput.textContent = currentTicketText;
  updateQaChecklist(analysis);
  updateSummary(analysis);
}

function fallbackCopy(text) {
  const copyArea = document.createElement("textarea");
  copyArea.value = text;
  document.body.appendChild(copyArea);
  copyArea.select();
  document.execCommand("copy");
  copyArea.remove();
}

async function copyTicket() {
  if (!currentTicketText) {
    return;
  }

  try {
    await navigator.clipboard.writeText(currentTicketText);
  } catch (error) {
    fallbackCopy(currentTicketText);
  }

  copyButton.textContent = "Copied";
  window.setTimeout(() => {
    copyButton.textContent = "Copy ticket";
  }, 1400);
}

sampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    requestInput.value = sampleRequests[button.dataset.sample];
    analyzeRequest();
  });
});

analyzeButton.addEventListener("click", analyzeRequest);
copyButton.addEventListener("click", copyTicket);
