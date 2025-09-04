const allStar = document.querySelectorAll('.rating .star');
const ratingValue = document.querySelector('.rating input');

allStar.forEach((item, idx) => {
    item.addEventListener('click', function () {
        let click = 0;
        ratingValue.value = idx + 1;

        allStar.forEach(i => {
            i.classList.replace('bxs-star', 'bx-star');
            i.classList.remove('active');
        });
        for (let i = 0; i < allStar.length; i++) {
            if (i <= idx) {
                allStar[i].classList.replace('bx-star', 'bxs-star');
                allStar[i].classList.add('active');
            } else {
                allStar[i].style.setProperty('--i', click);
                click++;
            }
        }
    });
});

// Reload the page when the form is submitted
document.querySelector("#ratingForm").addEventListener("submit", function (event) {
    event.preventDefault();  // Prevent form from actually submitting
    // You can also add code here to store or process the form data
    alert("Thank you for your feedback! The page will reload.");
    window.location.reload();  // This will reload the page
});

document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname.split("/").pop(); // Get current filename like 'homepage.html'
    const links = document.querySelectorAll("#menu li a");

    links.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === path || (path === "" && linkPath === "homepage.html")) {
            link.classList.add("active");
        }
    });
});
