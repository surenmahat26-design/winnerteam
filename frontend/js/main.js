
document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for section links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    console.log("KRISHI VISION AI frontend loaded!");
});
