(() => {
  const micro = [
    {title:"Start here",items:[["Overview","/microservices/"]]},
    {title:"Fundamentals",items:[["Monolith vs microservices","/microservices/monolith-vs-microservices/"],["When to use microservices","/microservices/when-to-use/"],["Service boundaries","/microservices/service-boundaries/"]]},
    {title:"Communication",items:[["REST between services","/microservices/rest-between-services/"],["Your first two services","/microservices/first-spring-boot-services/"],["Sync vs async communication","/microservices/sync-vs-async/"]]},
    {title:"Coming next",items:[["Infrastructure","#"],["Data consistency","#"],["Resilience","#"],["Security","#"],["Observability","#"],["Testing & deployment","#"],["Interview prep","#"]]}
  ];
  const sql = [
    {title:"Start here",items:[["Overview","/sql/"]]},
    {title:"SQL fundamentals",items:[["Introduction","/sql/introduction/"],["SELECT","/sql/select/"],["WHERE and operators","/sql/where/"],["ORDER BY, LIMIT, DISTINCT","/sql/order-by/"],["NULL handling","/sql/null/"],["Data types","/sql/data-types/"]]},
    {title:"Database design",items:[["Constraints and keys","/sql/constraints-and-keys/"],["Relationships & ER diagrams","/sql/relationships-er-diagrams/"],["Normalization","/sql/normalization/"]]},
    {title:"Data changes",items:[["INSERT, UPDATE, DELETE","/sql/dml-insert-update-delete/"],["CREATE, ALTER, DROP","/sql/ddl-create-alter-drop/"]]},
    {title:"Practice",items:[["SQL practice","/sql/practice/"]]}
  ];
  const path = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
  const isMicro = path === "/microservices" || path.startsWith("/microservices/");
  const isSql = path === "/sql" || path.startsWith("/sql/");
  if (!isMicro && !isSql) return;
  const groups = isMicro ? micro : sql;
  const courseName = isMicro ? "Microservices" : "SQL";
  document.body.classList.add("course-page");
  const header = document.querySelector("body > header");
  const main = document.querySelector("body > main");
  if (!main) return;
  const wrap = document.createElement("div"); wrap.className = "course-layout";
  const sidebar = document.createElement("aside"); sidebar.className = "course-sidebar"; sidebar.id = "course-sidebar"; sidebar.setAttribute("aria-label", courseName + " topics");
  const heading = document.createElement("a"); heading.className = "side-title"; heading.href = isMicro ? "/microservices/" : "/sql/"; heading.textContent = courseName + " course"; sidebar.append(heading);
  const kicker = document.createElement("div"); kicker.className = "side-kicker"; kicker.textContent = "Topics and lessons"; sidebar.append(kicker);
  groups.forEach(group => {
    const section = document.createElement("section"); section.className = "side-group";
    const title = document.createElement("div"); title.className = "side-kicker"; title.textContent = group.title; section.append(title);
    const list = document.createElement("ul");
    group.items.forEach(([label, href]) => {
      const li = document.createElement("li"); const a = document.createElement("a");
      a.className = "side-link"; a.href = href; a.textContent = label;
      if (href.replace(/\/$/, "") === path) a.setAttribute("aria-current", "page");
      if (href === "#") { a.style.opacity = ".45"; a.addEventListener("click", e => e.preventDefault()); }
      li.append(a); list.append(li);
    });
    section.append(list); sidebar.append(section);
  });
  const toolbar = document.createElement("div"); toolbar.className = "course-toolbar";
  const toggle = document.createElement("button"); toggle.className = "course-menu-toggle"; toggle.type = "button"; toggle.textContent = "☰  Topics"; toggle.setAttribute("aria-controls","course-sidebar"); toggle.setAttribute("aria-expanded","false"); toolbar.append(toggle);
  const label = document.createElement("span"); label.textContent = courseName + " course"; label.style.cssText = "font-size:12px;color:var(--muted)"; toolbar.append(label);
  const backdrop = document.createElement("div"); backdrop.className = "course-sidebar-backdrop"; backdrop.setAttribute("aria-hidden","true");
  wrap.append(sidebar, main);
  if (header) header.insertAdjacentElement("afterend", toolbar); else document.body.insertBefore(toolbar, document.body.firstChild);
  toolbar.insertAdjacentElement("afterend", wrap); document.body.append(backdrop);
  const close = () => { document.body.classList.remove("topics-open"); toggle.setAttribute("aria-expanded","false"); };
  toggle.addEventListener("click", () => { const open = document.body.classList.toggle("topics-open"); toggle.setAttribute("aria-expanded",String(open)); });
  backdrop.addEventListener("click", close); sidebar.addEventListener("click", e => { if (e.target.closest("a")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  const install = document.createElement("button"); install.className = "course-install"; install.type = "button"; install.textContent = "Install app";
  install.hidden = !(/iphone|ipad|ipod/i.test(navigator.userAgent)); if (header) header.append(install);
  let promptEvent;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); promptEvent = e; install.hidden = false; });
  install.addEventListener("click", async () => {
    if (promptEvent) { promptEvent.prompt(); await promptEvent.userChoice; promptEvent = null; install.hidden = true; }
    else alert("To install: open the browser menu and choose Add to Home Screen.");
  });
  window.addEventListener("appinstalled", () => { install.hidden = true; });
})();