// Select all sections and navbar links
const sections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-link');

// Function to show only selected section
function showSection(id) {
  sections.forEach(section => {
    if (section.id === id) {
      section.style.display = 'block';
    } else {
      section.style.display = 'none';
    }
  });
}

// When page loads — show home only
showSection('home');

// Add event listener for each navbar link
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault(); // Prevent jump scroll
    const targetId = link.getAttribute('href').substring(1);
    showSection(targetId);

    // Update active class
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});
