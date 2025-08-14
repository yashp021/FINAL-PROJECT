(function(){
  const btn = document.getElementById('themeToggle');
  const key = 'prefers-dark';
  const apply = (dark) => {
    document.body.classList.toggle('dark', dark);
    btn.querySelector('.label').textContent = dark ? 'Dark' : 'Light';
  };
  const saved = localStorage.getItem(key);
  const prefers = saved != null ? saved === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(prefers);
  btn.addEventListener('click', () => {
    const next = !document.body.classList.contains('dark');
    localStorage.setItem(key, String(next));
    apply(next);
  });
})();
