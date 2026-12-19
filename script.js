// Replace null with a confirmed ISO date, for example "2027-06-01T19:00:00+09:00".
// Until then, the countdown is a local DEMO, not a real event date.
const EVENT_DATE = null;
const demoDuration = (((3 * 24 + 6) * 60 + 38) * 60 + 51) * 1000;
const endTime = (() => {
  if (EVENT_DATE !== null) {
    const confirmed = Date.parse(EVENT_DATE);
    if (Number.isFinite(confirmed)) return confirmed;
  }
  const key = 'jazz-soul-demo-countdown-v1';
  try {
    let saved = Number(localStorage.getItem(key));
    if (!Number.isFinite(saved) || saved <= 0) {
      saved = Date.now() + demoDuration;
      localStorage.setItem(key, String(saved));
    }
    return saved;
  } catch {
    return Date.now() + demoDuration;
  }
})();

function updateCountdown() {
  const total = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  document.getElementById('days').textContent = String(days);
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Mobile navigation.
const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menu.setAttribute('aria-expanded', String(open));
});

function closeMenu(restoreFocus = false) {
  navigation.classList.remove('is-open');
  menu.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menu.focus();
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) closeMenu(true);
});
document.addEventListener('click', event => {
  if (navigation.classList.contains('is-open') &&
      !navigation.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
window.matchMedia('(max-width: 960px)').addEventListener('change', () => closeMenu());

// Section anchor navigation.
const status = document.getElementById('status');
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) {
      event.preventDefault();
      status.hidden = false;
      status.textContent = 'This section will be added in the next development step.';
      return;
    }
    status.hidden = true;
    closeMenu();
  });
});
// TICKET BOOKING DEMO

const ticketDialog = document.getElementById('ticket-dialog');
const ticketName = document.getElementById('dialog-ticket-name');
const ticketPrice = document.getElementById('dialog-ticket-price');

document.querySelectorAll('.ticket-button').forEach(button => {
  button.addEventListener('click', () => {

    const card = button.closest('.ticket-card');

    ticketName.textContent = button.dataset.ticket;
    ticketPrice.textContent =
      card.querySelector('.ticket-price').textContent;

    ticketDialog.showModal();

  });
});
