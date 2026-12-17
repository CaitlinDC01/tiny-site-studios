const stages = ["Consult", "Pre-approved", "Home search", "Offer", "Under contract", "Inspection", "Closing"];
let currentView = "overview";

function showView(view) {
  if (view === currentView) return;
  currentView = view;
  for (const name of ["overview", "agent", "client"]) {
    document.querySelector(`#${name}-view`).hidden = view !== name;
  }
  document.querySelectorAll(".mode button").forEach((button) => {
    const selected = button.dataset.view === view;
    button.classList.toggle("active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  document.querySelector("#flip-view").textContent = view === "client" ? "Back to overview" : "See the client experience →";
  const heading = document.querySelector(`#${view}-view h1`);
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function setStage(index) {
  document.querySelector("#pipeline-stage").textContent = stages[index];
  document.querySelector("#stage-title").textContent = stages[index];
  document.querySelector("#client-stage-title").textContent = stages[index];
  document.querySelector("#plain-stage").textContent = stages[index];
  document.querySelector("#stage-count").textContent = `${index + 1} of ${stages.length}`;
  document.querySelector("#client-stage-count").textContent = `${index + 1} of ${stages.length}`;
  document.querySelector("#progress-bar").style.width = `${((index + 1) / stages.length) * 100}%`;
  document.querySelectorAll(".stage-list button").forEach((button, itemIndex) => {
    button.classList.toggle("done", itemIndex < index);
    button.classList.toggle("current", itemIndex === index);
    button.querySelector("span").textContent = itemIndex < index ? "✓" : itemIndex + 1;
  });
  document.querySelectorAll("#client-progress > div").forEach((item, itemIndex) => {
    item.classList.toggle("done", itemIndex < index);
    item.classList.toggle("current", itemIndex === index);
    item.querySelector("span").textContent = itemIndex < index ? "✓" : itemIndex + 1;
  });
}

document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));
document.querySelector("#flip-view").addEventListener("click", () => showView(currentView === "client" ? "overview" : "client"));
document.querySelector("#pipeline-filter").addEventListener("change", (event) => {
  const filter = event.target.value;
  document.querySelectorAll("[data-journey]").forEach((row) => {
    row.hidden = filter !== "all" && row.dataset.journey !== filter;
  });
});

const reviewChecks = [...document.querySelectorAll(".review-check")];
function updateReviewCount() {
  const pending = reviewChecks.filter((checkbox) => !checkbox.checked).length;
  document.querySelector("#review-count").textContent = pending;
  document.querySelector("#review-label").textContent = pending === 1 ? "Document to review" : "Documents to review";
  document.querySelector("#review-caption").textContent = pending ? "Mark reviewed below" : "You're all caught up";
  document.querySelector("#review-status").textContent = pending
    ? `${pending} ${pending === 1 ? "document" : "documents"} awaiting review.`
    : "All sample documents reviewed.";
}
reviewChecks.forEach((checkbox) => checkbox.addEventListener("change", updateReviewCount));
updateReviewCount();
document.querySelectorAll("[data-stage]").forEach((button) => button.addEventListener("click", () => setStage(Number(button.dataset.stage))));
document.querySelector("#save").addEventListener("click", () => { const saved = document.querySelector("#saved"); saved.classList.add("show"); window.setTimeout(() => saved.classList.remove("show"), 2200); });
document.querySelector("#upload").addEventListener("click", (event) => { event.currentTarget.textContent = "✓ Sample upload complete"; });
document.querySelector("#send").addEventListener("click", () => { const input = document.querySelector("#question"); if (!input.value.trim()) return; input.value = ""; document.querySelector("#sent").hidden = false; });
