
const API_URL = "http://127.0.0.1:5000/api/predict";

const leafImage = document.getElementById("leafImage");
const previewContainer = document.getElementById("previewContainer");
const imagePreview = document.getElementById("imagePreview");
const fileName = document.getElementById("fileName");
const scannerMessage = document.getElementById("scannerMessage");
const analyzeBtn = document.getElementById("analyzeBtn");

// Create prediction result area
const resultContainer = document.createElement("div");
resultContainer.id = "predictionResult";
resultContainer.hidden = true;
previewContainer.appendChild(resultContainer);

let selectedFile = null;
let currentImageURL = null;

// Helper: create safe text elements
function createTextElement(tag, text, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}

// Helper: create a list
function createList(items) {
    const list = document.createElement("ul");

    items.forEach(item => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
    });

    return list;
}

// Select leaf image
leafImage.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
        scannerMessage.textContent = "Please select a JPG or PNG image.";
        this.value = "";
        return;
    }

    selectedFile = file;

    if (currentImageURL) {
        URL.revokeObjectURL(currentImageURL);
    }

    currentImageURL = URL.createObjectURL(file);

    imagePreview.src = currentImageURL;
    fileName.textContent = file.name;

    previewContainer.hidden = false;
    resultContainer.hidden = true;

    analyzeBtn.disabled = false;
    analyzeBtn.textContent = "Analyze Leaf";

    scannerMessage.textContent =
        "Image selected successfully. Ready for AI analysis.";
});

// Analyze leaf using Flask API
analyzeBtn.addEventListener("click", async function () {

    if (!selectedFile) {
        scannerMessage.textContent = "Please select a leaf image first.";
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";

    scannerMessage.textContent =
        "KRISHI VISION AI is analyzing your leaf. Please wait.";

    resultContainer.hidden = true;

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.error || "Prediction failed.");
        }

        const info = result.disease_info || {};

        // Clear previous results
        resultContainer.replaceChildren();

        // Result heading
        resultContainer.appendChild(
            createTextElement("h2", "AI Diagnosis Result")
        );

        // English disease name
        resultContainer.appendChild(
            createTextElement(
                "h3",
                info.english || result.disease.replaceAll("___", " - ").replaceAll("_", " ")
            )
        );

        // Nepali disease name
        resultContainer.appendChild(
            createTextElement(
                "h2",
                info.nepali || "नेपाली जानकारी उपलब्ध छैन"
            )
        );

        // Confidence
        resultContainer.appendChild(
            createTextElement(
                "p",
                "Model confidence: " + result.confidence + "%"
            )
        );

        // Symptoms
        resultContainer.appendChild(
            createTextElement("h3", "लक्षणहरू (Symptoms)")
        );

        resultContainer.appendChild(
            createList(info.symptoms || [])
        );

        // Management
        resultContainer.appendChild(
            createTextElement("h3", "व्यवस्थापन (Management)")
        );

        resultContainer.appendChild(
            createList(info.management || [])
        );

        // Disclaimer
        resultContainer.appendChild(
            createTextElement(
                "p",
                "यो AI को प्रारम्भिक अनुमान मात्र हो, निश्चित रोग निदान होइन। सही उपचारका लागि स्थानीय कृषि प्राविधिकसँग सल्लाह लिनुहोस्।"
            )
        );

        resultContainer.hidden = false;

        scannerMessage.textContent =
            "Analysis completed successfully!";

    } catch (error) {

        console.error("Prediction error:", error);

        scannerMessage.textContent =
            "Could not analyze the image: " + error.message;

    } finally {

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Again";
    }
});
