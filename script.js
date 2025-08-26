document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector(".search-box input");
    const searchButton = document.querySelector(".search-box button");
    const exitGhostModeButton = document.getElementById("exitGhostMode");

    searchButton.addEventListener("click", () => {
        const query = searchInput.value;
        if (query) {
            window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, ")
        }
    });

    exitGhostModeButton.addEventListener("click", () => {
        // This would typically navigate back to the main app
        // For this standalone version, we can just close the window or show a message
        alert("العودة إلى البرنامج الرئيسي (هذه وظيفة وهمية في هذا الإصدار المستقل).");
    });
});

