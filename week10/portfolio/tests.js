(() => {
  const frame = document.getElementById("portfolio-test-frame");
  const status = document.getElementById("portfolio-check-status");
  const list = document.getElementById("portfolio-check-results");
  let attempts = 0;
  let readyTimer;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function report(results) {
    list.replaceChildren();
    results.forEach((result) => {
      const item = document.createElement("li");
      const state = document.createElement("span");
      state.className = result.passed ? "pass" : "fail";
      state.textContent = result.passed ? "PASS" : "FAIL";
      const label = document.createElement("span");
      label.textContent = result.label + (result.detail ? " — " + result.detail : "");
      item.append(state, label);
      list.append(item);
    });
    const passed = results.filter((result) => result.passed).length;
    status.textContent = passed + " of " + results.length + " checks passed.";
    status.style.color = passed === results.length ? "var(--accent)" : "#ff827c";
  }

  async function run() {
    const win = frame.contentWindow;
    const doc = win && win.document;
    const checks = win && win.PortfolioGalleryChecks;

    if (!checks || !doc || !doc.querySelector(".project-explorer")) {
      attempts++;
      if (attempts > 80) {
        status.textContent = "The React project explorer did not become ready. Check the CDN connection and reload.";
        status.style.color = "#ff827c";
        return;
      }
      clearTimeout(readyTimer);
      readyTimer = setTimeout(run, 250);
      return;
    }

    const results = [];
    const test = (label, fn) => {
      try { results.push({ label, passed: Boolean(fn()) }); }
      catch (error) { results.push({ label, passed: false, detail: error.message }); }
    };
    const pause = () => wait(80);

    test("Portfolio data contains five distinct projects", () => checks.projects.length === 5 && new Set(checks.projects.map((project) => project.id)).size === 5);
    test("Every project has a live destination and source link", () => checks.projects.every((project) => project.demoUrl && project.githubUrl));
    test("Reusable React components and project data load", () => Boolean(win.PortfolioProjectData && win.PortfolioReactComponents && win.PortfolioReactComponents.PortfolioProjectCard && win.PortfolioGalleryUtils));
    test("React technology filter returns the React coursework project", () => checks.filterProjects(checks.projects, "React").some((project) => project.id === "react-components"));
    test("Open Library technology filter returns Book Search", () => checks.filterProjects(checks.projects, "Open Library").some((project) => project.id === "book-search"));
    test("All category preserves every project", () => checks.filterByCategory(checks.projects, "All").length === 5);
    test("Project explorer initially renders five cards", () => doc.querySelectorAll(".explorer-card").length === 5);

    const categoryButtons = [...doc.querySelectorAll(".explorer-filters button")];
    categoryButtons.find((button) => button.textContent.trim() === "React")?.click();
    await pause();
    test("Category filter shows only React projects", () => doc.querySelectorAll(".explorer-card").length === 1 && doc.querySelector(".explorer-card h3")?.textContent === "React Components & Props");

    categoryButtons.find((button) => button.textContent.trim() === "All projects")?.click();
    await pause();
    const search = doc.querySelector('.explorer-search input[type="search"]');
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(search, "Open Library");
    search.dispatchEvent(new win.Event("input", { bubbles: true }));
    await pause();
    test("Search finds a project by technology", () => doc.querySelectorAll(".explorer-card").length === 1 && doc.querySelector(".explorer-card h3")?.textContent === "Book Search");

    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(search, "");
    search.dispatchEvent(new win.Event("input", { bubbles: true }));
    await pause();
    const saveButton = doc.querySelector(".explorer-card .save-project");
    if (saveButton?.getAttribute("aria-pressed") !== "true") saveButton?.click();
    await pause();
    test("Save control marks a project as a favourite", () => doc.querySelector(".explorer-card .save-project")?.getAttribute("aria-pressed") === "true");

    const detailsButton = doc.querySelector(".explorer-card-actions button");
    detailsButton?.click();
    await pause();
    test("Details action opens an accessible project dialog", () => Boolean(doc.querySelector('[role="dialog"][aria-modal="true"] h2')));
    doc.querySelector(".explorer-dialog-top button")?.click();
    await pause();
    test("Close action dismisses the project dialog", () => !doc.querySelector('[role="dialog"][aria-modal="true"]'));

    report(results);
  }

  frame.addEventListener("load", () => { clearTimeout(readyTimer); attempts = 0; run(); });
  run();
})();