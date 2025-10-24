// Floating Scroll Button Logic
const scrollBtn = document.getElementById('scrollToggleBtn');
const scrollIcon = scrollBtn.querySelector('i');

function atTop() {
  return window.scrollY < 50;
}
function atBottom() {
  return window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;
}

function updateScrollBtn() {
  if (atBottom()) {
    scrollIcon.classList.remove('fa-arrow-down');
    scrollIcon.classList.add('fa-arrow-up');
  } else {
    scrollIcon.classList.remove('fa-arrow-up');
    scrollIcon.classList.add('fa-arrow-down');
  }
}

scrollBtn.addEventListener('click', function() {
  if (atBottom()) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
});

window.addEventListener('scroll', updateScrollBtn);
window.addEventListener('resize', updateScrollBtn);
document.addEventListener('DOMContentLoaded', updateScrollBtn);
