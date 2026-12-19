
document.addEventListener("DOMContentLoaded", () => {
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");
    const suggestions = document.querySelectorAll(".suggestion");

    function addMessage(text, sender) {
        const message = document.createElement("div");
        message.className = `message ${sender}-message`;

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        message.appendChild(paragraph);
        chatMessages.appendChild(message);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(question) {
        const q = question.toLowerCase();

        if (
            q.includes("early blight") ||
            q.includes("अल्टरनेरिया") ||
            q.includes("खैरो गोलाकार")
        ) {
            return "🌿 Early Blight (डढुवा रोग)\n\nलक्षण:\n• पातमा गोलाकार खैरो दाग देखिन सक्छन्।\n• दागमा घेराजस्तो आकृति देखिन सक्छ।\n• पुराना पात पहिले प्रभावित हुन सक्छन्।\n\nव्यवस्थापन:\n• संक्रमित पात हटाएर सुरक्षित रूपमा व्यवस्थापन गर्नुहोस्।\n• पात लामो समय भिजिरहने अवस्था कम गर्नुहोस्।\n• स्थानीय कृषि प्राविधिकको सल्लाह लिनुहोस्।";
        }

        if (
            q.includes("late blight") ||
            q.includes("पछौटे डढुवा")
        ) {
            return "🍃 Late Blight (पछौटे डढुवा)\n\nलक्षण:\n• पातमा पानीले भिजेजस्ता गाढा दाग देखिन सक्छन्।\n• चिसो र ओसिलो मौसममा रोग छिटो फैलिन सक्छ।\n\nव्यवस्थापन:\n• प्रभावित पात र बोटको निरीक्षण गर्नुहोस्।\n• खेतमा पानी जम्न नदिनुहोस्।\n• स्थानीय कृषि प्राविधिकसँग सल्लाह लिनुहोस्।";
        }

        if (
            q.includes("healthy") ||
            q.includes("protect") ||
            q.includes("स्वस्थ")
        ) {
            return "🌱 स्वस्थ बोटको हेरचाह:\n\n• सन्तुलित सिँचाइ गर्नुहोस्।\n• खेतमा राम्रो हावा आवतजावत हुने व्यवस्था गर्नुहोस्।\n• नियमित रूपमा पात जाँच गर्नुहोस्।\n• संक्रमित बोटलाई स्वस्थ बोटबाट अलग राख्नुहोस्।\n• सफा कृषि औजार प्रयोग गर्नुहोस्।";
        }

        if (
            q.includes("tomato") ||
            q.includes("गोलभेँडा")
        ) {
            return "🍅 गोलभेँडामा देखिन सक्ने समस्याहरू:\n\n• Early Blight\n• Late Blight\n• Bacterial Spot\n• Leaf Mold\n• Septoria Leaf Spot\n• Yellow Leaf Curl Virus\n\nपातमा देखिएको लक्षण, बोटको अवस्था र मौसमबारे बताउनुहोस्। म सम्भावित कारण बुझाउन मद्दत गर्छु।";
        }

        if (
            q.includes("potato") ||
            q.includes("आलु")
        ) {
            return "🥔 आलुमा देखिन सक्ने समस्याहरू:\n\n• Early Blight\n• Late Blight\n• Healthy Plant\n\nपातमा देखिएको दाग, रङ परिवर्तन वा अन्य लक्षणबारे बताउनुहोस्।";
        }

        if (
            q.includes("hello") ||
            q.includes("hi") ||
            q.includes("नमस्ते")
        ) {
            return "नमस्ते! 🌱 म Krishi Assistant हुँ। तपाईंलाई गोलभेँडा र आलुको रोग तथा बाली व्यवस्थापनबारे जानकारी दिन सक्छु।";
        }

        return "🌱 तपाईंको प्रश्नका लागि मसँग अहिले पर्याप्त जानकारी छैन। कृपया गोलभेँडा वा आलुको रोग, लक्षण वा बाली व्यवस्थापनबारे सोध्नुहोस्। थप जानकारीका लागि स्थानीय कृषि प्राविधिकसँग पनि परामर्श गर्नुहोस्।";
    }

    function sendQuestion(question) {
        const cleanQuestion = question.trim();

        if (!cleanQuestion) return;

        addMessage(cleanQuestion, "user");

        const response = getBotResponse(cleanQuestion);

        addMessage(response, "bot");
    }

    chatForm.addEventListener("submit", event => {
        event.preventDefault();

        sendQuestion(chatInput.value);
        chatInput.value = "";
        chatInput.focus();
    });

    suggestions.forEach(button => {
        button.addEventListener("click", () => {
            sendQuestion(button.textContent);
        });
    });
});
