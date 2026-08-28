// 1. Select all necessary elements
const form = document.getElementById("ticketForm");
const ticketPage = document.querySelector(".ticket-page");
const mainHeader = document.querySelector(".ticket-main");
const uploadArea = document.querySelector(".ticket-drag");
const avatarError = document.getElementById("avatar-error");
const ticketAvatarImg = document.getElementById("ticket-avatar-img");

// 2. Setup the hidden file input
const fileInput = document.createElement("input");
fileInput.type = "file";
fileInput.accept = "image/png, image/jpeg";

// This variable stores the file so we can check it later
let uploadedFile = null;

// 3. Handle the Avatar Selection
uploadArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const maxSize = 500 * 1024; // 500KB

  if (!file) return;

  // Check size and type
  if (file.size > maxSize) {
    avatarError.innerHTML =
      "❌ File too large. Please upload a photo under 500KB.";
    avatarError.style.color = "var(--Orange500)";
    uploadedFile = null; // Resetting so they can't submit a bad file
    return;
  }

  // If valid, save to our variable and show preview
  uploadedFile = file;
  avatarError.innerHTML = "Upload your photo (JPG or PNG, max size: 500KB).";
  avatarError.style.color = "var(--Neutral-300)";

  const reader = new FileReader();
  reader.onload = (event) => {
    ticketAvatarImg.src = event.target.result;
    document.querySelector(".ticket-drop").innerText =
      "Image uploaded successfully!";
  };
  reader.readAsDataURL(file);
});

// 4. The Final Submission Gatekeeper
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName");
  const email = document.getElementById("emailAddress");
  const github = document.getElementById("githubUsername");

  const nameErr = document.getElementById("name-error");
  const emailErr = document.getElementById("email-error");

  let isValid = true;

  // CHECK 1: Is the avatar missing?
  if (!uploadedFile) {
    avatarError.innerHTML =
      "❌ Please upload an avatar before generating your ticket.";
    avatarError.style.color = "var(--Orange500)";
    isValid = false;
  }

  // CHECK 2: Is the name empty?
  if (name.value.trim() === "") {
    nameErr.innerText = "❌ Please enter your full name";
    name.style.borderColor = "var(--Orange500)";
    isValid = false;
  } else {
    nameErr.innerText = "";
    name.style.borderColor = "var(--Neutral-0)";
  }

  // CHECK 3: Is the email valid?
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    emailErr.innerText = "❌ Please enter a valid email address";
    email.style.borderColor = "var(--Orange500)";
    isValid = false;
  } else {
    emailErr.innerText = "";
    email.style.borderColor = "var(--Neutral-0)";
  }

  // FINAL ACTION: Only run if isValid stayed TRUE
  if (isValid) {
    // Inject data into success state
    document.getElementById("display-name").innerText = name.value;
    document.getElementById("display-email").innerText = email.value;
    document.getElementById("card-name").innerText = name.value;

    const githubValue = github.value.trim();
    document.getElementById("card-github").innerText = githubValue.startsWith(
      "@",
    )
      ? githubValue
      : `@${githubValue}`;

    // Switch the UI
    mainHeader.style.display = "none";
    form.style.display = "none";
    ticketPage.style.display = "flex";
  }
});
