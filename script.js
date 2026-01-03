function toggleInfo(id) {
    const infoBox = document.getElementById(id);
    
    // Get the actual current display style
    const isCurrentlyVisible = window.getComputedStyle(infoBox).display;

    // First, hide all other open cards so only one is open at a time
    document.querySelectorAll('.details').forEach(box => {
        if (box.id !== id) {
            box.style.display = 'none';
        }
    });

    // Toggle the clicked card
    if (isCurrentlyVisible === "none") {
        infoBox.style.display = "flex";
    } else {
        infoBox.style.display = "none";
    }
}

function showJourneyDetails(title, description) {
    // Fill the panel with info
    document.getElementById("panel-title").innerText = title;
    document.getElementById("panel-desc").innerText = description;
    
    // Slide the panel open
    document.getElementById("side-panel").style.width = "350px";
}

function closePanel() {
    // Slide the panel shut
    document.getElementById("side-panel").style.width = "0";
}

// Optional: Close panel if user clicks outside of it
window.onclick = function(event) {
    const panel = document.getElementById("side-panel");
    if (event.target == panel) {
        closePanel();
    }
}