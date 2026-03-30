// Contact form reset functionality
const resetBtn = document.getElementById('resetBtn');
const text = document.getElementById('text');
const email = document.getElementById('email');
const scrollToTopBtn = document.getElementById('scrollToTopBtn');
// Add event listener to the reset button
resetBtn.addEventListener('click', () => {
    text.value = '';
    email.value = '';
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
})