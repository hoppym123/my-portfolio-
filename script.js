const Year = document.getElementById('year');
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
const email= document.getElementById('email');
const text = document.getElementById('text');
const resetBtn = document.getElementById('resetBtn'); 
const themeToggle = document.getElementById('themeToggle'); 
const themeIcon = document.getElementById('themeIcon');

//form reset
resetBtn.addEventListener('click',()=>{
    email.value = '';
    text.value = '';
});




//footer
const year = new Date().getFullYear();
document.getElementById('year').textContent = year;
// Scroll to top button functionality
scrollToTopBtn.addEventListener("click" ,()=>{
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// toggle theme
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    // Update the icon based on the current theme
    if(document.body.classList.contains('dark-theme')){
        themeIcon.textContent = '☀️'; // sun icon for dark mode
    } else {
        themeIcon.textContent = '🌙'; // moon icon for light mode
    }
});
