// Loads lesson notes live from github.com/iKirtesh/SQL
(async () => {
  const RAW = 'https://raw.githubusercontent.com/iKirtesh/SQL/main/';
  const lessons = [
    ['introduction', 'Introduction to SQL', '01-basics/01-setup-and-intro/notes.md'],
    ['select', 'SELECT', '01-basics/02-select/notes.md'],
    ['where', 'WHERE and operators', '01-basics/03-where-and-operators/notes.md'],
    ['order-by', 'ORDER BY, LIMIT, DISTINCT', '01-basics/04-order-by-limit-distinct/notes.md'],
    ['null', 'NULL handling', '01-basics/05-null-handling/notes.md']
  ];
  const el = document.getElementById('content');
  const i = lessons.findIndex(l => l[0] === el.dataset.page);
  const path = i < 0 ? '01-basics/questions.md' : lessons[i][2];
  try {
    const res = await fetch(RAW + path);
    if (!res.ok) throw new Error(res.status);
    const text = (await res.text())
      .replace(/^# \d+\. /, '# ')
      .replace('`database/practice_db.sql`', '[practice database](' + RAW + 'database/practice_db.sql)');
    el.innerHTML = DOMPurify.sanitize(marked.parse(text));
    el.querySelectorAll('table').forEach(t => {
      const box = document.createElement('div');
      box.className = 'tw';
      t.replaceWith(box);
      box.append(t);
    });
    if (i >= 0) {
      const link = (l, label) => '<a href="/sql/' + l + '">' + label + '</a>';
      const prev = i ? link(lessons[i - 1][0] + '/', '← ' + lessons[i - 1][1]) : link('', '← Course');
      const next = i + 1 < lessons.length ? link(lessons[i + 1][0] + '/', lessons[i + 1][1] + ' →') : link('practice/', 'Practice →');
      el.insertAdjacentHTML('beforeend', '<div class="pager">' + prev + next + '</div>');
    }
  } catch (e) {
    el.innerHTML = '<p>Could not load this page. <a href="https://github.com/iKirtesh/SQL/blob/main/' + path + '">Read it on GitHub</a>.</p>';
  }
})();
