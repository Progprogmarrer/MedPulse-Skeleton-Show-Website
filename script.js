const signupScreen = document.getElementById("signupScreen");
const loginScreen = document.getElementById("loginScreen");
const mainScreen = document.getElementById("mainScreen");
const servicesScreen = document.getElementById("services");
const projectsScreen = document.getElementById("projects");
const aboutScreen = document.getElementById("about");
const servicesBtn = document.getElementById("servicesButton");
const projectsBtn = document.getElementById("projectsButton");
const aboutBtn = document.getElementById("aboutButton");
const loginLink = document.getElementById("loginLink");
const loginBtn = document.getElementById("loginBtn");
const mainContent = document.querySelector(".main-content");

let currentScreen = "signup";

function showLogin() {
  signupScreen.classList.remove("active");
  loginScreen.classList.add("active");

  currentScreen = "login";
}

loginLink.addEventListener("click", showLogin);

function showMainScreen() {
  loginScreen.classList.remove("active");
  mainScreen.classList.add("active");

  hideNavScreens();
  mainContent.classList.add("active");

  currentScreen = "main";
}
loginBtn.addEventListener("click", showMainScreen);

function showServices() {
  mainContent.classList.remove("active");
  servicesScreen.classList.add("active");
}
servicesBtn.addEventListener("click", showServices);

projectsBtn.addEventListener("click", () => {
  servicesScreen.classList.remove("active");
  projectsScreen.classList.add("active");
});

aboutBtn.addEventListener("click", () => {
  projectsScreen.classList.remove("active");
  aboutScreen.classList.add("active");
});

document.querySelector(".home-btn").addEventListener("click", () => {
  aboutScreen.classList.remove("active");
  mainContent.classList.add("active");
});
