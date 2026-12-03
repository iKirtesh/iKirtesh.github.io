(() => {
"use strict";
const QUIZ={"sql/introduction": ["Which command group does CREATE belong to?", "DDL", "DML", "TCL"], "sql/select": ["Does SELECT change the stored data?", "No", "Yes", "Only with an alias"], "sql/where": ["Which is evaluated first?", "AND", "OR", "Left to right only"], "sql/order-by": ["Which clause guarantees row order?", "ORDER BY", "GROUP BY", "The primary key"], "sql/null": ["How do you test for a missing value?", "IS NULL", "= NULL", "== NULL"], "sql/data-types": ["Best type for money?", "NUMERIC", "REAL", "DOUBLE PRECISION"], "sql/ddl-create-alter-drop": ["Which removes the table itself?", "DROP", "DELETE", "TRUNCATE"], "sql/dml-insert-update-delete": ["UPDATE without WHERE changes...", "every row", "the first row", "nothing"], "sql/constraints-and-keys": ["How many primary keys can a table have?", "One", "Two", "Any number"], "sql/relationships-er-diagrams": ["Many-to-many needs...", "a junction table", "a comma separated column", "two primary keys"], "sql/normalization": ["3NF removes which dependency?", "Transitive", "Primary key", "Foreign key"], "sql/inner-join": ["INNER JOIN returns...", "only matching pairs", "all left rows", "all rows of both tables"], "sql/outer-joins": ["LEFT JOIN keeps all rows from...", "the left table", "the right table", "the smaller table"], "sql/self-and-cross-join": ["A self join needs...", "two aliases", "two copies on disk", "a UNION"], "sql/union-intersect-except": ["Which keeps duplicates?", "UNION ALL", "UNION", "INTERSECT"], "sql/over-partition-by": ["Does a window function collapse rows?", "No", "Yes", "Only with PARTITION BY"], "sql/ranking-functions": ["Which has no gaps after ties?", "DENSE_RANK", "RANK", "Neither"], "sql/lead-lag": ["LAG reads...", "an earlier row", "a later row", "the last row"], "sql/running-totals-and-frames": ["A frame decides...", "which rows are included", "which columns show", "the table order on disk"], "microservices/monolith-vs-microservices": ["A key cost of microservices?", "Network and operational complexity", "No independent scaling", "One shared deployment"], "microservices/when-to-use": ["A good first choice for a tiny team?", "Modular monolith", "Twenty services", "A shared database across services"], "microservices/service-boundaries": ["Split services by...", "business capability", "technical layer", "file size"], "microservices/rest-between-services": ["Which method is not idempotent by default?", "POST", "GET", "PUT"], "microservices/first-spring-boot-services": ["If product-service is stopped, the order call...", "fails", "uses a cache automatically", "waits forever by design"], "microservices/sync-vs-async": ["In async messaging the sender...", "does not wait for the consumer", "blocks for the reply", "calls the consumer directly"], "microservices/openfeign": ["What do you write for a Feign client?", "An interface", "A servlet", "A database table"], "microservices/grpc": ["What defines a gRPC contract?", "A .proto file", "A JSON sample", "An HTML page"], "microservices/kafka-events": ["Where is ordering guaranteed?", "Within a partition", "Across the whole topic", "Across all topics"], "microservices/rabbitmq": ["Producers publish to...", "an exchange", "a consumer", "a database"], "microservices/api-versioning": ["Which change is usually safe?", "Adding an optional field", "Removing a field", "Renaming a field"], "microservices/service-discovery": ["What does a registry store?", "Service instance addresses", "Customer orders", "Source code"], "microservices/api-gateway": ["A gateway is the...", "single entry point", "database of each service", "message broker"], "microservices/central-config": ["Where should secrets NOT go?", "Plain files in Git", "A secret manager", "Protected variables"], "microservices/load-balancing": ["Round robin sends requests...", "to each instance in turn", "only to the first", "at random database rows"], "microservices/database-per-service": ["Who may write a service's tables?", "Only that service", "Any service", "The gateway"], "microservices/saga": ["What undoes a completed saga step?", "A compensating action", "An automatic rollback", "A restart"], "microservices/outbox": ["The outbox solves...", "the dual-write problem", "slow queries", "user login"], "microservices/cqrs-event-sourcing": ["Event sourcing stores...", "every change as an event", "only the latest state", "only errors"], "microservices/idempotency": ["Repeating an idempotent request...", "has the same effect", "doubles the effect", "always fails"], "microservices/consistency-and-caching": ["On a cache miss you...", "read the database and store the value", "return an error", "delete the database"], "microservices/timeouts-retries": ["Which is worth retrying?", "503", "400", "401"], "microservices/circuit-breaker": ["Half-open means...", "a few trial calls", "all calls pass", "all data is deleted"], "microservices/bulkhead-rate-limit": ["A bulkhead protects against...", "one dependency using all resources", "SQL injection", "lost source code"], "microservices/health-and-shutdown": ["Readiness decides...", "whether to send traffic", "the programming language", "the database schema"], "microservices/jwt-oauth2": ["A JWT signature proves...", "it was not altered", "the payload is secret", "the user is an admin"], "microservices/service-to-service": ["Zero trust means...", "verify every request", "trust the internal network", "skip tokens"], "microservices/secrets-and-api-security": ["Which prevents SQL injection?", "Parameterised queries", "CORS", "Longer URLs"], "microservices/logging": ["A correlation ID links...", "logs of one request", "two databases", "user passwords"], "microservices/metrics": ["p99 latency describes...", "the slow tail", "the fastest request", "the average"], "microservices/distributed-tracing": ["A span is...", "one step in a trace", "a database table", "a log level"], "microservices/alerting-and-slos": ["An error budget is...", "the allowed failure", "the cloud bill", "the number of logs"], "microservices/contract-testing": ["Testcontainers provides...", "real dependencies in containers", "a UI designer", "a code formatter"], "microservices/docker": ["A container is...", "a running instance of an image", "a virtual machine image file only", "a Git branch"], "microservices/kubernetes": ["A Deployment manages...", "pod replicas", "source files", "DNS registrars"], "microservices/ci-cd": ["A canary release...", "sends a little traffic to the new version", "deletes the old database", "skips tests"], "microservices/theory-questions": ["A good answer includes...", "the trade-off", "only the tool name", "a long definition list"], "microservices/system-design": ["The first step is to...", "clarify requirements", "pick Kubernetes", "write code"], "microservices/explain-your-project": ["When explaining your project, be...", "honest and specific", "vague", "focused on buzzwords"]};
const key=location.pathname.replace(/index\.html$/,"").replace(/^\/|\/$/g,"");
const main=document.querySelector("main"); if(!main)return;
// Mark only content already identified as important by the lesson author.
if (document.body.dataset.view === "lesson") {
  const highlightText = (element, tone) => {
    if (!element || !element.textContent.trim() || element.querySelector("mark") ||
        element.closest("mark, pre, details, nav, .pager") ||
        element.querySelector("pre, details, ul, ol, p, div, table, h2, h3")) return;
    const marker = document.createElement("mark");
    marker.className = "study-highlight highlight-" + tone;
    while (element.firstChild) marker.append(element.firstChild);
    element.append(marker);
  };
  const firstText = box => box.querySelector(":scope > p:not(.co-title), :scope > blockquote > p, :scope > ul > li, :scope > ol > li");
  const types = [
    [".co-learn", "mint"],
    [".co-tip", "yellow"],
    [".co-hint", "rose"],
    [".co-explain", "teal"],
    [".co-practice", "periwinkle"],
    [".co-alert", "peach"]
  ];
  for (const [selector, tone] of types) {
    main.querySelectorAll(selector).forEach(box => highlightText(firstText(box), tone));
  }
  main.querySelectorAll(".co-interview").forEach(box => {
    const questions = box.querySelectorAll("p:not(.co-title) > strong, li > strong");
    if (questions.length) {
      questions.forEach(question => highlightText(question, "lilac"));
    } else {
      highlightText(firstText(box), "lilac");
    }
  });
  // Keep regular prose understated: highlight concise terms already in bold.
  main.querySelectorAll("p > strong, li > strong").forEach(term => {
    if (term.closest(".co, a, h1, h2, h3, h4") || term.textContent.trim().length > 90) return;
    highlightText(term, "blue");
  });
  // Rules and pitfalls sometimes appear as plain-text lists rather than callouts.
  main.querySelectorAll("h2, h3").forEach(heading => {
    const title = heading.textContent.trim().toLowerCase();
    const warning = /^(common (mistakes|traps|pitfalls)|warnings|gotchas)$/.test(title);
    const keyRule = /^(important rules|key takeaways|things to remember|key points)$/.test(title);
    if ((!warning && !keyRule) || !heading.nextElementSibling?.matches("ul, ol")) return;
    [...heading.nextElementSibling.children].slice(0, 3).forEach(item => {
      if (item.matches("li") && item.textContent.trim().length <= 200 && !item.querySelector("ul, ol, pre, p, div")) {
        highlightText(item, warning ? "peach" : "mint");
      }
    });
  });
}

const read=()=>{try{return JSON.parse(localStorage.getItem("done")||"{}")}catch(e){return {}}};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n};
const mark=()=>{const done=read();document.querySelectorAll("a.side-link, main section li>a").forEach(a=>a.classList.toggle("is-done",!!done[a.getAttribute("href").replace(/^\/|\/$/g,"")]))};
main.querySelectorAll("pre").forEach(pre=>{if(pre.querySelector("code.language-text"))return;const box=el("div","code-box"),b=el("button","copy-btn","Copy");b.type="button";pre.before(box);box.append(pre,b);
 b.addEventListener("click",()=>navigator.clipboard.writeText(pre.innerText).then(()=>b.textContent="Copied",()=>b.textContent="Select and copy").finally(()=>setTimeout(()=>b.textContent="Copy",1500)))});
const q=QUIZ[key];
if(q){
 const h1=main.querySelector("h1"),mins=Math.max(1,Math.round(main.innerText.split(/\s+/).length/200));if(h1)h1.after(el("p","read-time","⏱ "+mins+" min read"));
 const [question,right,...wrong]=q,box=el("div","quiz");box.append(el("strong","","❓ Quick check: "+question));
 const out=el("p","quiz-out");out.setAttribute("aria-live","polite");
 [right,...wrong].sort(()=>Math.random()-.5).forEach(o=>{const b=el("button","quiz-opt",o);b.type="button";b.addEventListener("click",()=>{const ok=o===right;b.classList.add(ok?"right":"wrong");out.textContent=ok?"Correct!":"Not quite. Try again."});box.append(b)});
 box.append(out);
 const tick=el("button","done-btn");tick.type="button";const paint=()=>{const d=!!read()[key];tick.textContent=d?"✅ Completed":"Mark as completed";tick.setAttribute("aria-pressed",String(d))};
 tick.addEventListener("click",()=>{const d=read();d[key]?delete d[key]:d[key]=1;try{localStorage.setItem("done",JSON.stringify(d))}catch(e){}paint();mark()});paint();
 const pager=main.querySelector(".pager");pager?pager.before(box,tick):main.append(box,tick);
}
mark();
})();
