var url = "../hue-quest.file-archive/";
window.history.replaceState(null, document.title, url);

var doc = {
    e: document,
    create(i) {return this.e.createElement(i)},
    id(i) {return this.e.getElementById(i)},
}

var Archives = doc.id("Archives");

var ArchivesList = [
    "Hue Quest: Beta v2.5.5-2 / Pre-Release",
    "Hue Quest: Beta v2.5.5-1 / Pre-Release",
    "Hue Quest: Beta v2.5.5 / Released / Stable Build",
];
var ArchivesLoc = [
    "https://github.com/NodeFoxStudios/Home/releases/download/archives/2.5.5-2.zip",
    "https://github.com/NodeFoxStudios/Home/releases/download/archives/2.5.5-1.zip",
    "https://github.com/NodeFoxStudios/Home/releases/download/archives/2.5.5.zip",
];

for(let i = 0; i < ArchivesList.length; i++) {
    var a = doc.create("a");
    a.textContent = ArchivesList[i];

    Archives.append(a);
}

Archives.childNodes.forEach(item => {
    item.addEventListener("click", function() {
        window.open(ArchivesLoc[[...Archives.childNodes].indexOf(item)]);
    })
})