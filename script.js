// Sindhi Urdu Text Tools
// Free and Open Source - MIT License

const textInput = document.getElementById("textInput");
const result = document.getElementById("result");

// Word Counter
function countWords(text) {
    return text.trim()
        ? text.trim().split(/\s+/u).length
        : 0;
}

// Live Statistics
function updateStats() {
    const text = textInput.value;

    document.getElementById("wordCount").textContent =
        countWords(text);

    document.getElementById("charCount").textContent =
        Array.from(text).length;

    document.getElementById("lineCount").textContent =
        text.length ? text.split(/\r\n|\r|\n/).length : 0;
}

// Display Messages
function showMessage(message) {
    result.textContent = message;
}

// Live Text Updates
textInput.addEventListener("input", function () {
    updateStats();
    result.textContent = "";
});

// Clean Text
function cleanText() {
    textInput.value = textInput.value
        .normalize("NFC")
        .replace(/\r\n?/g, "\n")
        .replace(/[\uFEFF\u200B]/g, "")
        .split("\n")
        .map(line => line.trim())
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

    updateStats();
    showMessage("Text cleaned successfully!");
}

// Remove Extra Spaces
function removeSpaces() {
    textInput.value = textInput.value
        .replace(/[ \t\u00A0]+/g, " ")
        .split("\n")
        .map(line => line.trim())
        .join("\n")
        .trim();

    updateStats();
    showMessage("Extra spaces removed successfully!");
}

// Copy Text
async function copyText() {
    if (!textInput.value.trim()) {
        showMessage("Please enter some text first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(textInput.value);
        showMessage("Text copied successfully!");
    } catch (error) {
        textInput.focus();
        textInput.select();
        showMessage("Press Ctrl+C to copy the selected text.");
    }
}

// Download Text
function downloadText() {
    if (!textInput.value.trim()) {
        showMessage("Please enter some text first.");
        return;
    }

    const blob = new Blob(
        ["\uFEFF", textInput.value],
        { type: "text/plain;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sindhi-urdu-text.txt";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    showMessage("Text file download started!");
}

// Clear Text
function clearText() {
    if (textInput.value &&
        !confirm("Are you sure you want to clear the text?")) {
        return;
    }

    textInput.value = "";
    updateStats();
    showMessage("Text cleared successfully!");
    textInput.focus();
}

// Newspaper Headline Checker
function checkHeadline(limit) {
    const words = countWords(textInput.value);
    const column = limit === 10 ? "3-Column" : "5-Column";

    if (words === 0) {
        showMessage("Please enter a headline first.");
        return;
    }

    if (words <= limit) {
        showMessage(
            column + " Headline: " + words +
            "/" + limit + " words. Within limit!"
        );
    } else {
        showMessage(
            column + " Headline: " + words +
            "/" + limit + " words. Remove " +
            (words - limit) + " extra words."
        );
    }
}

// Initialize
updateStats();
