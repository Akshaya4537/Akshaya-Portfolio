const enterButton = document.getElementById("enterButton");
const welcomePage = document.querySelector(".welcome-page");
const homePage = document.getElementById("homePage");

enterButton.addEventListener("click", function () {

    welcomePage.style.display = "none";

    homePage.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// VIEW MY PROFILE BUTTON

const profileButton = document.getElementById("profileButton");
const aboutSection = document.getElementById("about");

profileButton.addEventListener("click", function () {
    aboutSection.scrollIntoView({
        behavior: "smooth"
    });
});
