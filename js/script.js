// Theme init
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.body.setAttribute('data-theme','dark');
})();

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  let userName = prompt("What's your name?");
  if (userName && userName.trim() !== "") {
    document.getElementById('User').textContent = userName.trim();
  }
});

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
function applyThemeIcon(){
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  themeBtn.textContent = isDark ? '☀️' : '🌙';
}
applyThemeIcon();
themeBtn.addEventListener('click', () => {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('theme','light');
  } else {
    document.body.setAttribute('data-theme','dark');
    localStorage.setItem('theme','dark');
  }
  applyThemeIcon();
});

// Time
function updateTime(){
  const el = document.getElementById('currentTime');
  if (el) el.textContent = new Date().toString();
}
setInterval(updateTime, 1000);
updateTime();

// Form
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const nama = document.getElementById('nama').value;
  const tanggalLahir = document.getElementById('tanggalLahir').value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const pesan = document.getElementById('pesan').value;

  document.getElementById('displayBox').innerHTML = `
    Current time: ${new Date().toString()}<br><br>
    <strong>Nama:</strong> ${nama}<br>
    <strong>Tanggal Lahir:</strong> ${tanggalLahir}<br>
    <strong>Jenis Kelamin:</strong> ${gender}<br>
    <strong>Pesan:</strong> ${pesan}
  `;
});

// Sidebar
const sidebar = document.getElementById('sidebar');
const openBtn = document.getElementById('openSidebar');
const closeBtn = document.getElementById('closeSidebar');

openBtn.addEventListener('click', () => {
  sidebar.classList.add('open');
  sidebar.setAttribute('aria-hidden','false');
});
closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('open');
  sidebar.setAttribute('aria-hidden','true');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden','true');
  }
});
document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !openBtn.contains(e.target)) {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden','true');
  }
});
