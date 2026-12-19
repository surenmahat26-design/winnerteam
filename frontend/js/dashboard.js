
document.addEventListener("DOMContentLoaded", () => {
    const scanCount = document.getElementById("scanCount");
    const scanHistory = document.getElementById("scanHistory");

    // Read saved scan history from this browser
    let scans = [];

    try {
        scans = JSON.parse(localStorage.getItem("krishiScans")) || [];
    } catch (error) {
        scans = [];
    }

    // Update total scan count
    scanCount.textContent = scans.length;

    // Display recent scans
    if (scans.length > 0) {
        scanHistory.innerHTML = "";

        scans.slice(0, 5).forEach(scan => {
            const item = document.createElement("div");

            item.style.padding = "12px 0";
            item.style.borderBottom = "1px solid #e5eee6";

            const title = document.createElement("strong");
            title.textContent = scan.crop || "Leaf image";

            const detail = document.createElement("p");
            detail.textContent =
                `${scan.disease || "Analysis pending"} · ${scan.date || ""}`;

            item.append(title, detail);
            scanHistory.appendChild(item);
        });
    }
});
