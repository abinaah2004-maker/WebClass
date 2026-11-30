// React-powered project explorer: search, filter, sort, save and inspect projects.
if (!window.React || !window.ReactDOM) {
  const mount = document.getElementById("react-project-gallery");
  if (mount) mount.textContent = "The React project explorer could not load. Check your connection and refresh the page.";
} else {
  const { useEffect, useMemo, useState } = React;
  const projects = window.PortfolioProjectData || [];
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  const STORAGE_KEY = "abinash-portfolio-saved-projects";

  function readSavedProjects() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function ProjectCard({ project, saved, onToggleSaved, onDetails }) {
    return (
      <article className="explorer-card">
        <div className={"explorer-art art-" + project.id}>
          <span className="explorer-art-index">{project.category.toUpperCase()}</span>
          <strong>{project.mark}</strong>
          <span className="explorer-art-symbol" aria-hidden="true">✳</span>
        </div>
        <div className="explorer-card-body">
          <div className="explorer-card-meta">
            <span>{project.category}</span>
            <button
              className={"save-project" + (saved ? " is-saved" : "")}
              type="button"
              aria-pressed={saved}
              aria-label={(saved ? "Remove " : "Save ") + project.title + (saved ? " from saved projects" : " to saved projects")}
              onClick={() => onToggleSaved(project.id)}
            >{saved ? "★ Saved" : "☆ Save"}</button>
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="explorer-tags" aria-label={project.title + " technologies"}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="explorer-card-actions">
            <button type="button" onClick={() => onDetails(project)}>View details <span aria-hidden="true">↗</span></button>
            <a href={project.demoUrl}>Live project <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </article>
    );
  }

  function ProjectDialog({ project, onClose }) {
    useEffect(() => {
      if (!project) return undefined;
      const handleKeyDown = (event) => {
        if (event.key === "Escape") onClose();
      };
      document.addEventListener("keydown", handleKeyDown);
      document.body.classList.add("dialog-open");
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.classList.remove("dialog-open");
      };
    }, [project, onClose]);

    if (!project) return null;
    return (
      <div className="explorer-dialog-backdrop" onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}>
        <section className="explorer-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
          <div className="explorer-dialog-top">
            <span className="eyebrow">PROJECT / DETAILS</span>
            <button type="button" onClick={onClose} autoFocus aria-label="Close project details">Close ×</button>
          </div>
          <p className="explorer-dialog-category">{project.category}</p>
          <h2 id="project-dialog-title">{project.title}</h2>
          <p className="explorer-dialog-description">{project.description}</p>
          <h3>What I practised</h3>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <div className="explorer-dialog-tags">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="explorer-dialog-actions">
            <a className="button" href={project.demoUrl}>Open project ↗</a>
            <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">View source ↗</a>
          </div>
        </section>
      </div>
    );
  }

  function PortfolioProjects() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("featured");
    const [savedOnly, setSavedOnly] = useState(false);
    const [savedProjects, setSavedProjects] = useState(readSavedProjects);
    const [activeProject, setActiveProject] = useState(null);

    useEffect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects));
      } catch {
        // The project explorer remains usable if browser storage is unavailable.
      }
    }, [savedProjects]);

    const visibleProjects = useMemo(() => {
      const normalizedQuery = query.trim().toLowerCase();
      const filtered = projects.filter((project) => {
        const matchesCategory = category === "All" || project.category === category;
        const searchableText = [project.title, project.description, project.category, ...project.technologies].join(" ").toLowerCase();
        const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
        const matchesSaved = !savedOnly || savedProjects.includes(project.id);
        return matchesCategory && matchesQuery && matchesSaved;
      });
      if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
      if (sort === "category") filtered.sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));
      return filtered;
    }, [query, category, sort, savedOnly, savedProjects]);

    function toggleSaved(id) {
      setSavedProjects((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    }

    function resetFilters() {
      setQuery("");
      setCategory("All");
      setSort("featured");
      setSavedOnly(false);
    }

    return (
      <div className="project-explorer">
        <div className="explorer-intro-row">
          <div>
            <span className="eyebrow">INTERACTIVE PROJECT LIBRARY</span>
            <h3 className="explorer-heading">Explore what I've <em>built.</em></h3>
          </div>
          <div className="explorer-stat"><strong>{projects.length.toString().padStart(2, "0")}</strong><span>PROJECTS<br/>IN THIS COLLECTION</span></div>
        </div>

        <div className="explorer-controls">
          <label className="explorer-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects or technologies…" aria-label="Search projects or technologies" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </label>
          <label className="explorer-sort">SORT
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="title">Name: A–Z</option>
              <option value="category">Category</option>
            </select>
          </label>
        </div>

        <div className="explorer-filter-row">
          <div className="explorer-filters" role="group" aria-label="Filter projects by category">
            {categories.map((item) => (
              <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item === "All" ? "All projects" : item}</button>
            ))}
          </div>
          <button className={"saved-filter" + (savedOnly ? " active" : "")} type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly((value) => !value)}>★ Saved ({savedProjects.length})</button>
        </div>

        <div className="explorer-results-line" aria-live="polite">
          <span>SHOWING <strong>{visibleProjects.length}</strong> OF {projects.length} PROJECTS</span>
          {(query || category !== "All" || savedOnly || sort !== "featured") && <button type="button" onClick={resetFilters}>Reset filters ↺</button>}
        </div>

        {visibleProjects.length ? (
          <div className="explorer-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} saved={savedProjects.includes(project.id)} onToggleSaved={toggleSaved} onDetails={setActiveProject} />
            ))}
          </div>
        ) : (
          <div className="explorer-empty">
            <span aria-hidden="true">⌕</span>
            <h3>No matching projects</h3>
            <p>Try another search or clear the current filters.</p>
            <button type="button" onClick={resetFilters}>Show all projects</button>
          </div>
        )}

        <p className="explorer-note">Built with React components, props, state, hooks, derived data and browser storage. Saved projects stay in this browser.</p>
        <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    );
  }

  window.PortfolioGalleryChecks = {
    projects,
    filterProjects: window.PortfolioGalleryUtils.filterPortfolioProjects,
    filterByCategory: (items, selectedCategory) => selectedCategory === "All" ? items : items.filter((item) => item.category === selectedCategory)
  };

  const mount = document.getElementById("react-project-gallery");
  if (mount) ReactDOM.createRoot(mount).render(<PortfolioProjects />);
}
