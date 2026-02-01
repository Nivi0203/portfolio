const hiBtn = document.getElementById("hiBtn");

hiBtn.addEventListener("click", function () {
    alert("Hi, I'm learning Full Stack!");
});
const skillsBtn = document.getElementById("skillsBtn");
const skillsList = document.getElementById("skillsList");

skillsBtn.addEventListener("click", function () {

    skillsList.innerHTML = `
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Node.js</li>
        <li>AWS</li>
    `;

});
    document.getElementById("dark").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

let count = 0;

document.getElementById("btn").addEventListener("click", function () {
    count++;
    document.getElementById("count").innerText = count;
});
document.getElementById("toggle").addEventListener("click", function () {
    let skills = document.getElementById("skills");

    if (skills.style.display === "none") {
        skills.style.display = "block";
    } else {
        skills.style.display = "none";
    }
});
setInterval(function () {
    let time = new Date().toLocaleTimeString();
    document.getElementById("clock").innerText = time;
}, 1000);

