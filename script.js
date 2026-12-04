
"use strict";

/* Sindhi Urdu Text Tools - Version 2.0 */

const $ = id => document.getElementById(id);

const textInput = $("textInput");
const message = $("message");
const headlineResult = $("headlineResult");
const progressBar = $("progressBar");

let currentLanguage = "en";
let activeColumn = null;
let activeLimit = null;
let messageKey = "";

const columnLimits = {
    1: 5,
    2: 8,
    3: 10,
    4: 12,
    5: 15,
    6: 18,
    7: 20,
    8: 25
};

/* Language translations */

const translations = {
    en: {
        subtitle: "Free Text Processing Toolkit for Everyone",
        words: "Words",
        characters: "Characters",
        noSpaces: "Without Spaces",
        lines: "Lines",
        paragraphs: "Paragraphs",
        editor: "Text Editor",
        font: "Font",
        fontSize: "Font Size",
        direction: "Direction",
        clean: "Clean Text",
        spaces: "Remove Extra Spaces",
        blank: "Remove Blank Lines",
        copy: "Copy Text",
        download: "Download TXT",
        clear: "Clear Text",
        newspaper: "Newspaper Headline Checker",
        checkerHelp: "Select a newspaper column or enter your own word limit.",
        customLimit: "Custom Word Limit",
        check: "Check Limit",
        about: "About This Project",
        aboutText: "A free and open-source toolkit for Sindhi and Urdu journalists, writers, students and content creators.",
        privacy: "Your text is processed locally in your browser. This toolkit does not send your text to a server.",
        placeholder: "Enter your Sindhi, Urdu or English text here...",
        cleaned: "Text cleaned successfully!",
        spacesRemoved: "Extra spaces removed!",
        blankRemoved: "Blank lines removed!",
        copied: "Text copied successfully!",
        copyError: "Unable to copy. Please copy manually.",
        downloaded: "Text file download started!",
        cleared: "Text cleared!",
        empty: "Please enter some text first.",
        invalid: "Enter a whole number between 1 and 10000.",
        confirmClear: "Are you sure you want to clear your text?",
        selectColumn: "Select a column to check your headline.",
        within: "Within limit!",
        exceeded: "Words over limit",
        column: "Column",
        custom: "Custom limit"
    },

    sd: {
        subtitle: "سڀني لاءِ مفت ٽيڪسٽ پروسيسنگ ٽولز",
        words: "لفظ",
        characters: "اکر",
        noSpaces: "خالي جاين کانسواءِ",
        lines: "سٽون",
        paragraphs: "پيراگراف",
        editor: "متن ايڊيٽر",
        font: "فونٽ",
        fontSize: "فونٽ جي ماپ",
        direction: "لکڻ جو رخ",
        clean: "متن صاف ڪريو",
        spaces: "واڌو خالي جايون ختم ڪريو",
        blank: "خالي سٽون ختم ڪريو",
        copy: "متن ڪاپي ڪريو",
        download: "متن ڊائونلوڊ ڪريو",
        clear: "متن ختم ڪريو",
        newspaper: "اخباري سرخي چيڪر",
        checkerHelp: "اخبار جا ڪالم چونڊيو يا لفظن جي حد مقرر ڪريو.",
        customLimit: "لفظن جي مرضي موجب حد",
        check: "حد چيڪ ڪريو",
        about: "پروجيڪٽ بابت",
        aboutText: "سنڌي ۽ اردو صحافين، ليکڪن، شاگردن ۽ مواد ٺاهيندڙن لاءِ مفت اوپن سورس ٽولز.",
        privacy: "توهان جو متن صرف برائوزر ۾ پروسيس ٿئي ٿو، ڪنهن سرور ڏانهن نٿو موڪليو وڃي.",
        placeholder: "هتي پنهنجو سنڌي، اردو يا انگريزي متن لکو...",
        cleaned: "متن صاف ٿي ويو!",
        spacesRemoved: "واڌو خالي جايون ختم ٿي ويون!",
        blankRemoved: "خالي سٽون ختم ٿي ويون!",
        copied: "متن ڪاپي ٿي ويو!",
        copyError: "متن ڪاپي نه ٿيو، پاڻ ڪاپي ڪريو.",
        downloaded: "متن ڊائونلوڊ ٿيڻ شروع ٿي ويو!",
        cleared: "متن ختم ٿي ويو!",
        empty: "مهرباني ڪري پهريان متن لکو.",
        invalid: "1 کان 10000 تائين پورو انگ داخل ڪريو.",
        confirmClear: "ڇا توهان سمورو متن ختم ڪرڻ چاهيو ٿا؟",
        selectColumn: "سرخي چيڪ ڪرڻ لاءِ ڪالم چونڊيو.",
        within: "مقرر حد اندر آهي!",
        exceeded: "حد کان وڌيڪ لفظ",
        column: "ڪالم",
        custom: "مقرر ڪيل حد"
    },

    ur: {
        subtitle: "سب کے لیے مفت ٹیکسٹ پروسیسنگ ٹولز",
        words: "الفاظ",
        characters: "حروف",
        noSpaces: "خالی جگہوں کے بغیر",
        lines: "سطریں",
        paragraphs: "پیراگراف",
        editor: "ٹیکسٹ ایڈیٹر",
        font: "فونٹ",
        fontSize: "فونٹ کا سائز",
        direction: "تحریر کی سمت",
        clean: "متن صاف کریں",
        spaces: "اضافی خالی جگہیں ختم کریں",
        blank: "خالی سطریں ختم کریں",
        copy: "متن کاپی کریں",
        download: "متن ڈاؤن لوڈ کریں",
        clear: "متن ختم کریں",
        newspaper: "اخباری سرخی چیکر",
        checkerHelp: "اخبار کے کالم منتخب کریں یا الفاظ کی حد مقرر کریں۔",
        customLimit: "الفاظ کی اپنی حد",
        check: "حد چیک کریں",
        about: "پروجیکٹ کے بارے میں",
        aboutText: "سندھی اور اردو صحافیوں، لکھاریوں، طلبہ اور مواد تخلیق کرنے والوں کے لیے مفت اوپن سورس ٹولز۔",
        privacy: "آپ کا متن صرف براؤزر میں پروسیس ہوتا ہے، کسی سرور پر نہیں بھیجا جاتا۔",
        placeholder: "یہاں اپنا سندھی، اردو یا انگریزی متن لکھیں...",
        cleaned: "متن صاف ہوگیا!",
        spacesRemoved: "اضافی خالی جگہیں ختم ہوگئیں!",
        blankRemoved: "خالی سطریں ختم ہوگئیں!",
        copied: "متن کاپی ہوگیا!",
        copyError: "متن کاپی نہیں ہوا، خود کاپی کریں۔",
        downloaded: "ٹیکسٹ فائل ڈاؤن لوڈ ہونا شروع ہوگئی!",
        cleared: "متن ختم ہوگیا!",
        empty: "براہ کرم پہلے متن لکھیں۔",
        invalid: "1 سے 10000 تک مکمل عدد درج کریں۔",
        confirmClear: "کیا آپ تمام متن ختم کرنا چاہتے ہیں؟",
        selectColumn: "سرخی چیک کرنے کے لیے کالم منتخب کریں۔",
        within: "مقررہ حد کے اندر ہے!",
        exceeded: "حد سے زیادہ الفاظ",
        column: "کالم",
        custom: "مقررہ حد"
    }
};

function t(key) {
    return translations[currentLanguage][key]
        || translations.en[key]
        || key;
}

/* Safe preference storage */

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // Website remains usable if storage is blocked.
    }
}

function getPreference(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch (error) {
        return fallback;
    }
}

/* Text statistics */

function countWords(text) {
    return text.trim()
        .split(/\s+/u)
        .filter(word => /[\p{L}\p{N}]/u.test(word))
        .length;
}

function updateStatistics() {

    const text = textInput.value;
    const trimmed = text.trim();

    $("wordCount").textContent = countWords(text);

    $("charCount").textContent =
        Array.from(text).length;

    $("noSpaceCount").textContent =
        Array.from(text.replace(/\s/gu, "")).length;

    $("lineCount").textContent =
        trimmed ? text.split(/\r\n|\r|\n/).length : 0;

    $("paragraphCount").textContent =
        trimmed
            ? trimmed.split(/\r?\n[ \t]*\r?\n+/)
                .filter(p => p.trim()).length
            : 0;

    if (activeLimit !== null) {
        renderHeadlineResult();
    }
}

/* Status messages */

function showMessage(key) {
    messageKey = key;
    message.textContent = t(key);
    message.hidden = false;
}

/* Text cleaning */

function normalizeSpaces(text) {
    return text
        .replace(/\r\n?/g, "\n")
        .split("\n")
        .map(line => line
            .replace(/[ \t\u00A0]+/g, " ")
            .trim())
        .join("\n")
        .trim();
}

function cleanText() {

    if (!textInput.value.trim()) {
        showMessage("empty");
        return;
    }

    textInput.value = normalizeSpaces(textInput.value)
        .replace(/\n{3,}/g, "\n\n")
        .normalize("NFC");

    updateStatistics();
    showMessage("cleaned");
}

function removeExtraSpaces() {

    if (!textInput.value.trim()) {
        showMessage("empty");
        return;
    }

    textInput.value = normalizeSpaces(textInput.value);

    updateStatistics();
    showMessage("spacesRemoved");
}

function removeBlankLines() {

    if (!textInput.value.trim()) {
        showMessage("empty");
        return;
    }

    textInput.value = textInput.value
        .split(/\r\n|\r|\n/)
        .filter(line => line.trim() !== "")
        .join("\n");

    updateStatistics();
    showMessage("blankRemoved");
}

/* Copy text */

async function copyText() {

    if (!textInput.value.trim()) {
        showMessage("empty");
        return;
    }

    try {
        await navigator.clipboard.writeText(textInput.value);
        showMessage("copied");
    } catch (error) {
        textInput.focus();
        textInput.select();
        showMessage("copyError");
    }
}

/* Download text */

function downloadText() {

    if (!textInput.value.trim()) {
        showMessage("empty");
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

    showMessage("downloaded");
}

/* Clear text */

function clearText() {

    if (!textInput.value) {
        showMessage("empty");
        return;
    }

    if (window.confirm(t("confirmClear"))) {
        textInput.value = "";
        updateStatistics();
        showMessage("cleared");
        textInput.focus();
    }
}

/* Newspaper headline checker */

function renderHeadlineResult() {

    const words = countWords(textInput.value);

    const label = activeColumn
        ? `${activeColumn} ${t("column")}`
        : t("custom");

    const percentage = Math.min(
        (words / activeLimit) * 100, 100
    );

    progressBar.style.width = `${percentage}%`;

    if (!textInput.value.trim()) {

        headlineResult.className = "result";
        headlineResult.textContent = t("empty");
        progressBar.style.width = "0%";
        return;
    }

    if (words <= activeLimit) {

        headlineResult.className = "result success";

        headlineResult.textContent =
            `${label}: ${words}/${activeLimit} — ${t("within")}`;

        progressBar.style.background = "var(--success)";

    } else {

        headlineResult.className = "result error";

        headlineResult.textContent =
            `${label}: ${words}/${activeLimit} — ${t("exceeded")}: ${words - activeLimit}`;

        progressBar.style.background = "var(--danger)";
    }
}

function selectColumn(column) {

    activeColumn = column;
    activeLimit = columnLimits[column];

    document.querySelectorAll("[data-column]")
        .forEach(button => {

            const selected =
                Number(button.dataset.column) === column;

            button.classList.toggle("active", selected);

            button.setAttribute(
                "aria-pressed", String(selected)
            );
        });

    renderHeadlineResult();
}

function checkCustomLimit() {

    const limit = Number($("customLimit").value);

    if (!Number.isInteger(limit)
        || limit < 1
        || limit > 10000) {

        showMessage("invalid");
        return;
    }

    activeColumn = null;
    activeLimit = limit;

    document.querySelectorAll("[data-column]")
        .forEach(button => {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

    renderHeadlineResult();
}

/* Theme settings */

function applyTheme(theme) {

    const dark = theme === "dark";

    document.body.classList.toggle("dark", dark);

    $("themeToggle").textContent = dark ? "☀️" : "🌙";

    $("themeToggle").setAttribute(
        "aria-pressed", String(dark)
    );

    savePreference("sut-theme", dark ? "dark" : "light");
}

function toggleTheme() {

    applyTheme(
        document.body.classList.contains("dark")
            ? "light"
            : "dark"
    );
}

/* Language settings */

function changeLanguage(language) {

    currentLanguage =
        Object.prototype.hasOwnProperty.call(
            translations, language
        ) ? language : "en";

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "en" ? "ltr" : "rtl";

    $("language").value = currentLanguage;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {
            element.textContent = t(element.dataset.i18n);
        });

    document.querySelectorAll("[data-column]")
        .forEach(button => {

            const column = Number(button.dataset.column);

            button.textContent =
                `${column} ${t("column")}`
                + (currentLanguage === "en" && column > 1 ? "s" : "");
        });

    textInput.placeholder = t("placeholder");

    if (activeLimit !== null) {
        renderHeadlineResult();
    } else {
        headlineResult.textContent = t("selectColumn");
    }

    if (!message.hidden && messageKey) {
        message.textContent = t(messageKey);
    }

    savePreference("sut-language", currentLanguage);
}

/* Font and editor settings */

$("fontFamily").addEventListener("change", event => {

    textInput.style.fontFamily =
        `"${event.target.value}", Arial, sans-serif`;
});

$("fontSize").addEventListener("change", event => {

    textInput.style.fontSize =
        `${event.target.value}px`;
});

$("direction").addEventListener("change", event => {

    textInput.dir = event.target.value;
});

/* Button events */

textInput.addEventListener("input", updateStatistics);

$("cleanBtn").addEventListener("click", cleanText);

$("spacesBtn").addEventListener("click", removeExtraSpaces);

$("blankBtn").addEventListener("click", removeBlankLines);

$("copyBtn").addEventListener("click", copyText);

$("downloadBtn").addEventListener("click", downloadText);

$("clearBtn").addEventListener("click", clearText);

$("checkCustom").addEventListener("click", checkCustomLimit);

$("themeToggle").addEventListener("click", toggleTheme);

$("language").addEventListener("change", event => {
    changeLanguage(event.target.value);
});

document.querySelectorAll("[data-column]")
    .forEach(button => {

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            selectColumn(Number(button.dataset.column));
        });
    });

/* Initialize website */

applyTheme(getPreference("sut-theme", "light"));

changeLanguage(getPreference("sut-language", "en"));

updateStatistics();
