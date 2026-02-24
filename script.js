document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    if (!header) return;

    let btn = document.getElementById('theme-toggle');
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'theme-toggle';
        btn.className = 'theme-toggle';
        btn.style.cssText = 'position:fixed; top:1rem; right:1rem; padding:0.5rem 1rem; border-radius:4px; border:none; cursor:pointer;';
        header.appendChild(btn);
    }

    const applyTheme = (dark) => {
        document.body.classList.toggle('dark', dark);
        btn.innerText = dark ? '☀️ Mode Clair' : '🌙 Mode Sombre';
    };

    const saved = localStorage.getItem('theme');
    applyTheme(saved === 'dark');

    btn.addEventListener('click', () => {
        const dark = !document.body.classList.contains('dark');
        applyTheme(dark);
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
});