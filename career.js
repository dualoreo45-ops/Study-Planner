const chips = document.querySelectorAll(".chip");
const careerGoalInput = document.getElementById("careerGoal");
const saveBtn = document.getElementById("saveCareerBtn");
const savedText = document.getElementById("savedText");

// toggle active chips
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chip.classList.toggle("active");
  });
});

// load previous data
window.addEventListener("load", () => {
  const savedGoal = localStorage.getItem("careerGoal");
  const savedInterests = JSON.parse(localStorage.getItem("careerInterests") || "[]");

  if (savedGoal) {
    careerGoalInput.value = savedGoal;
  }

  if (savedInterests.length) {
    chips.forEach((chip) => {
      if (savedInterests.includes(chip.textContent)) {
        chip.classList.add("active");
      }
    });
  }
});

// save
saveBtn.addEventListener("click", () => {
  const goal = careerGoalInput.value.trim();
  const interests = [];

  chips.forEach((chip) => {
    if (chip.classList.contains("active")) {
      interests.push(chip.textContent);
    }
  });

  localStorage.setItem("careerGoal", goal);
  localStorage.setItem("careerInterests", JSON.stringify(interests));

  savedText.hidden = false;
});