// ======== Responsive Navbar (Hamburger Menu) =========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Toggle navigation on small screens
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Close menu when a link is clicked (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


// ======== Countdown Timer (to January 10, 2026) =========
const countdownEl = document.getElementById('countdown-timer');

if (countdownEl) {
  const targetDate = new Date('January 10, 2026 00:00:00').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      countdownEl.innerHTML = "Enrollment is Open!";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownEl.innerHTML = `
      <span>${days}d</span> 
      <span>${hours}h</span> 
      <span>${minutes}m</span> 
      <span>${seconds}s</span>
    `;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}
