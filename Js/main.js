// Navbar Active Link
document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll("#menu li a");
    links.forEach(link => {
        const href = link.getAttribute("href");
        if (href === path || (path === "" && href === "index.html")) {
            link.classList.add("active");
        }
    });
});

// Ratings Page Logic
const allStar = document.querySelectorAll('.rating .star');
const ratingValue = document.querySelector('.rating input');

if(allStar.length && ratingValue){
    allStar.forEach((item, idx) => {
        item.addEventListener('click', function() {
            let click = 0;
            ratingValue.value = idx + 1;
            allStar.forEach(i => {
                i.classList.replace('bxs-star','bx-star');
                i.classList.remove('active');
            });
            for(let i=0; i<allStar.length; i++){
                if(i <= idx){
                    allStar[i].classList.replace('bx-star','bxs-star');
                    allStar[i].classList.add('active');
                } else {
                    allStar[i].style.setProperty('--i', click);
                    click++;
                }
            }
        });
    });

    document.querySelector("#ratingForm")?.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Thank you for your feedback! The page will reload.");
        window.location.reload();
    });
}
