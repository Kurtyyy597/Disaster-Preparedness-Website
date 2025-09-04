window.addEventListener("DOMContentLoaded", function() {
    const menuItems = document.querySelectorAll('#menu li a');
    const currentPage = window.location.pathname; // Get the current page URL

    menuItems.forEach(item => {
        const linkPath = item.getAttribute('href'); 

        if (currentPage.includes(linkPath)) {
            item.classList.add('active'); // Add the active class
        } else {
            item.classList.remove('active'); // Remove the active class from others
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname.split("/").pop(); 
    const links = document.querySelectorAll("#menu li a");

    links.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === path || (path === "" && linkPath === "homepage.html")) {
            link.classList.add("active");
        }
    });
});
