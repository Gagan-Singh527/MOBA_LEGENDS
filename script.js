function visible(imageURL) {

    // Prevent multiple popups
    if (document.getElementById("imageOverlay")) {
        return;
    }

    // Create overlay
    const overlay = document.createElement("div");
    overlay.id = "imageOverlay";

    Object.assign(overlay.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0, 0, 0, 0.92)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: "9999"
    });

    // Create image
    const image = document.createElement("img");

    image.src = imageURL;
    image.alt = "Ultimate Form";

    Object.assign(image.style, {
        maxWidth: "90%",
        maxHeight: "90%",
        objectFit: "contain",
        border: "3px solid cyan",
        borderRadius: "12px",
        boxShadow: "0 0 30px cyan"
    });

    // Create close button
    const closeButton = document.createElement("button");

    closeButton.innerHTML = "&times;";

    Object.assign(closeButton.style, {
        position: "absolute",
        top: "20px",
        right: "30px",
        fontSize: "35px",
        color: "white",
        background: "red",
        border: "none",
        borderRadius: "10px",
        padding: "5px 15px",
        cursor: "pointer"
    });

    // Close popup
    function closePopup() {
        overlay.remove();
        document.removeEventListener("keydown", escapeHandler);
    }

    // Escape key functionality
    function escapeHandler(event) {
        if (event.key === "Escape") {
            closePopup();
        }
    }

    closeButton.addEventListener("click", closePopup);

    // Close by clicking outside image
    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) {
            closePopup();
        }
    });

    overlay.appendChild(image);
    overlay.appendChild(closeButton);

    document.body.appendChild(overlay);

    document.addEventListener("keydown", escapeHandler);

    // Handle missing image
    image.onerror = function() {
        alert("Image could not be loaded. Please check the image filename.");
        closePopup();
    };
}