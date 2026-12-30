var url = "../Games";
window.history.replaceState(null, document.title, url);

var doc = {
    e: document,
    qsa(...args) {return this.e.querySelectorAll(...args)},
    ael(...args) {return this.e.addEventListener(...args)},
    create(i) {return this.e.createElement(i)},
    id(i) {return this.e.getElementById(i)},
}

var bgcss = doc.id("bgcss");

var imgList = [
    "../assets/images/TheCG.png",
    "../assets/images/HueQuestLogo.png",
    "../assets/images/PlanetariumLogo.png",
];

var gameList = [
    "The Colors Game",
    "Hue Quest",
    "PLANETARIUM",
];
var ACList = [
    "TCG",
    "HQ",
    "UNSET",
];
var genreList = [
    "Strategy",
    "Psychological Thriller",
    "Simulator",
];

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

for(let i = 1; i < gameList.length+1; i++) {
    var gameObject = doc.create("p");
    var gameBackground = doc.create("p");
    var gameImg = doc.create("img");
    var gameTitle = doc.create("p");
    var gameSubTitle = doc.create("p");
    var gameGenre = doc.create("p");
    var windowsPlatform = doc.create("img");

    gameObject.id = "gameObject";
    gameBackground.id = "gameBackground";
    gameImg.id = "gameImg";
    gameTitle.id = "gameTitle";
    gameSubTitle.id = "gameSubTitle";
    gameGenre.id = "gameGenre";
    windowsPlatform.id = "windowsPlatform";

    gameImg.draggable = false;
    windowsPlatform.draggable = false;

    gameImg.src = imgList[i-1];

    gameTitle.textContent = gameList[i-1];
    gameSubTitle.textContent = ACList[i-1];
    gameGenre.textContent = genreList[i-1];

    if(gameTitle.textContent == gameList[0]) {
        windowsPlatform.className = "windows";
        windowsPlatform.id = "";
    }

    windowsPlatform.src = "../assets/images/WindowsLogo.png";

    gamesBackground.appendChild(gameObject);
    gameObject.append(gameBackground, gameTitle, gameSubTitle, gameGenre, windowsPlatform);
    gameBackground.appendChild(gameImg);
}

var InstructionWrapper = doc.id("InstructionWrapper");
var closeIWB = doc.id("closeIWB");

var homeButton = doc.id("homeButton");

homeButton.addEventListener("click", function() {
    location.replace("../index.html");
})
homeButton.addEventListener("mouseover", function() {
    homeButton.style.cursor = "pointer";
    homeButton.style.background = "white";
    homeButton.style.color = "black";
})
homeButton.addEventListener("mouseout", function() {
    homeButton.style.cursor = "default";
    homeButton.style.background = "transparent";
    homeButton.style.color = "white";
})

closeIWB.addEventListener("mousedown", function() {
    InstructionWrapper.style.display = "none";
})
closeIWB.addEventListener("mouseover", function() {
    closeIWB.style.cursor = "pointer";
    closeIWB.style.border = "2.5px solid #222222";
    closeIWB.style.background = "#555555";
})
closeIWB.addEventListener("mouseout", function() {
    closeIWB.style.border = "2.5px solid #555555";
    closeIWB.style.background = "#777777";
})

var gameLinks = [
    "https://nodefoxstudios.itch.io/color98",
    "https://store.steampowered.com/app/4149900/Hue_Quest/",
    "https://nodefoxstudios.itch.io/planetarium",
];
var extraGL = [
    "./Games.html",
    "https://nodefoxstudios.itch.io/huequest",
    "./Games.html",
];

gamesBackground.childNodes.forEach(element => {
    element.addEventListener("mousedown", async function(e) {
        var btnPos = [...gamesBackground.childNodes].indexOf(element);
        if(e.button == 0) {
            window.open(gameLinks[btnPos]);
            if(extraGL[btnPos] !== null) {
                location.replace(extraGL[btnPos]);
            }
        } else if(e.button == 2 && btnPos == 1) {
            await wait(100);
            userPrompt.style.display = "inline";
        }
    })
});

userPrompt.addEventListener("keydown", async function(e) {
    if(e.key == "Enter") {
        var object = [...userPrompt.childNodes][3];

        if(object.textContent == "AuthKey=To:hue-quest.file-archive/index.html") {
            location.replace("../hue-quest.file-archive/index.html");
        }
        await wait(1);
        object.textContent = "";
    }
})

var all = doc.qsa("*");

all.forEach(item => {
    item.addEventListener("click", function() {
        if(item.id == "MainWrapper") return;
        else if(item.id !== "userPrompt" && item.id !== "" && userPrompt.style.display == "inline") userPrompt.style.display = "none";
    })
})