// English and Hungarian texts. The language follows the browser until the player
// picks one with the switch in the top right corner; the choice is kept in
// localStorage.
var I18N = {
    en: {
        title: "Armand's Obstacle Course",
        briefTitle: "Armand's Obstacle Course (Briefing)",
        inputTitle: "Armand's Obstacle Course (Providing data)",
        scoreTitle: "Scoreboard",
        play: "PLAY",
        start: "START",
        briefInfo: "Your main goal is to not to die ;] and to accomplish that, you only need to do some really simple things:",
        collectPre: "Collect the",
        blue: "blue",
        collectPost: "boxes.",
        avoidPre: "Avoid",
        red: "red boxes.",
        youArePre: "You are the",
        orange: "orange ball.",
        controls: "Controls:",
        controlsInfo: "<br />W/↑: UP <br />S/↓: DOWN <br />A/←: LEFT <br />D/→: RIGHT",
        yourName: "Your name:",
        submit: "Submit my score!",
        username: "Username",
        score: "Score",
        deaths: "Death count:",
        newGame: "New Game",
        music: "Music:",
        sounds: "Sounds:",
        remember: "Remember: Try not to die!",
        clickToStart: "Click LMB to start",
        hello: "Oh, hello there!",
        harder: "Believe me, the next level will be harder!",
        endNear: "The end is near!",
        survived: "Successfully survived the game!",
        finalScore: "Final score:",
        redirecting: "Redirecting to high scores!",
        level: "Level",
        of3: " of 3"
    },
    hu: {
        title: "Armand akadálypályája",
        briefTitle: "Armand akadálypályája (eligazítás)",
        inputTitle: "Armand akadálypályája (adatmegadás)",
        scoreTitle: "Ranglista",
        play: "JÁTÉK",
        start: "INDULÁS",
        briefInfo: "A fő cél, hogy ne halj meg ;] Ehhez csak néhány nagyon egyszerű dolgot kell tenned:",
        collectPre: "Gyűjtsd össze a",
        blue: "kék",
        collectPost: "dobozokat.",
        avoidPre: "Kerüld el a",
        red: "piros dobozokat.",
        youArePre: "Te vagy a",
        orange: "narancssárga labda.",
        controls: "Irányítás:",
        controlsInfo: "<br />W/↑: FEL <br />S/↓: LE <br />A/←: BALRA <br />D/→: JOBBRA",
        yourName: "A neved:",
        submit: "Pontszám mentése!",
        username: "Játékos",
        score: "Pontszám",
        deaths: "Halálok száma:",
        newGame: "Új játék",
        music: "Zene:",
        sounds: "Hangok:",
        remember: "Ne feledd: próbálj meg nem meghalni!",
        clickToStart: "Kattints a bal egérgombbal!",
        hello: "Ó, szia!",
        harder: "Higgy nekem, a következő pálya nehezebb!",
        endNear: "Közel a vég!",
        survived: "Sikeresen túlélted a játékot!",
        finalScore: "Végső pontszám:",
        redirecting: "Irány a ranglista!",
        level: "Pálya",
        of3: " / 3"
    }
};

function currentLang() {
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) { /* storage blocked */ }
    if (saved === "en" || saved === "hu") return saved;
    return (navigator.language || "en").toLowerCase().indexOf("hu") === 0 ? "hu" : "en";
}

function t(key) {
    var lang = currentLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

function setLang(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) { /* storage blocked */ }
    location.reload();
}

function applyI18n() {
    var lang = currentLang();
    document.documentElement.lang = lang;
    var titleKey = document.documentElement.getAttribute("data-title");
    if (titleKey) document.title = t(titleKey);
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    // Only fixed markup from the table above, never user input.
    nodes = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < nodes.length; i++) nodes[i].innerHTML = t(nodes[i].getAttribute("data-i18n-html"));
    nodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (i = 0; i < nodes.length; i++) nodes[i].placeholder = t(nodes[i].getAttribute("data-i18n-placeholder"));

    var sw = document.createElement("div");
    sw.className = "lang-switch";
    ["en", "hu"].forEach(function (code) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = code.toUpperCase();
        b.setAttribute("aria-pressed", code === lang ? "true" : "false");
        b.setAttribute("aria-label", code === "en" ? "English" : "Magyar");
        b.onclick = function () { if (code !== lang) setLang(code); };
        sw.appendChild(b);
    });
    document.body.appendChild(sw);
}

document.addEventListener("DOMContentLoaded", applyI18n);
