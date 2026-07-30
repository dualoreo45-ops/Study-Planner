// Modal Functions
function openModal(modalId) {
  document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('show');
}

// Profile Functions
function saveProfile() {
  const name = document.getElementById("studentName").value;
  const studentClass = document.getElementById("studentClass").value;
  const school = document.getElementById("studentSchool").value;
  const goal = document.getElementById("studentGoal").value;

  if (!name || !studentClass || !school) {
    alert("Please fill all fields!");
    return;
  }

  document.getElementById("displayName").textContent = name;
  document.getElementById("displayClass").textContent = studentClass;
  document.getElementById("displaySchool").textContent = school;
  document.getElementById("displayGoal").textContent = goal || "No goal set";

  document.getElementById("profileForm").hidden = true;
  document.getElementById("profileCard").hidden = false;

  localStorage.setItem("studentProfile", JSON.stringify({ name, class: studentClass, school, goal }));
}

function editProfile() {
  document.getElementById("profileForm").hidden = false;
  document.getElementById("profileCard").hidden = true;
}

// Load saved profile
window.addEventListener("load", () => {
  const savedProfile = localStorage.getItem("studentProfile");
  if (savedProfile) {
    const profile = JSON.parse(savedProfile);
    document.getElementById("studentName").value = profile.name;
    document.getElementById("studentClass").value = profile.class;
    document.getElementById("studentSchool").value = profile.school;
    document.getElementById("studentGoal").value = profile.goal;

    document.getElementById("displayName").textContent = profile.name;
    document.getElementById("displayClass").textContent = profile.class;
    document.getElementById("displaySchool").textContent = profile.school;
    document.getElementById("displayGoal").textContent = profile.goal || "No goal set";

    document.getElementById("profileForm").hidden = true;
    document.getElementById("profileCard").hidden = false;
  }
});

// Theme Toggle
function toggleTheme() {
  document.body.classList.toggle("light-mode");
  const isDark = !document.body.classList.contains("light-mode");
  const lampLight = document.querySelector(".lamp-light");
  if (lampLight) {
    lampLight.classList.toggle("on", isDark);
  }
  document.getElementById("modeText").textContent = isDark ? "Current: Dark Mode 🌙" : "Current: Light Mode ☀️";
}

// Task Logic
const startBtn = document.getElementById("startBtn");
const plannerSection = document.getElementById("plannerSection");
const tasksSection = document.getElementById("tasksSection");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let tasks = [];
let completedCount = 0;

startBtn.addEventListener("click", () => {
  plannerSection.scrollIntoView({ behavior: "smooth" });
});

addTaskBtn.addEventListener("click", () => {
  const subject = document.getElementById("subject").value;
  const topic = document.getElementById("topic").value.trim();
  const duration = document.getElementById("duration").value;

  if (!subject || !topic || !duration) {
    alert("Please fill all fields (subject, topic, time).");
    return;
  }

  const task = {
    id: Date.now(),
    subject,
    topic,
    duration: Number(duration),
    completed: false
  };

  tasks.push(task);
  renderTasks();
  clearForm();
  updateProgress();
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) li.classList.add("completed");

    const info = document.createElement("div");
    info.className = "task-info";

    const subjectSpan = document.createElement("span");
    subjectSpan.className = "subject";
    subjectSpan.textContent = task.subject;

    const topicSpan = document.createElement("span");
    topicSpan.className = "topic";
    topicSpan.textContent = task.topic;

    const durationSpan = document.createElement("span");
    durationSpan.className = "duration";
    durationSpan.textContent = `${task.duration} min`;

    info.appendChild(subjectSpan);
    info.appendChild(topicSpan);
    info.appendChild(durationSpan);

    const btn = document.createElement("button");
    btn.className = "complete-btn";
    btn.textContent = task.completed ? "Done ✅" : "Mark done";
    btn.addEventListener("click", () => toggleComplete(task.id));

    li.appendChild(info);
    li.appendChild(btn);
    taskList.appendChild(li);
  });

  tasksSection.classList.add("in-view");
}

function toggleComplete(id) {
  tasks = tasks.map((t) => {
    if (t.id === id) {
      return { ...t, completed: !t.completed };
    }
    return t;
  });

  completedCount = tasks.filter((t) => t.completed).length;
  renderTasks();
  updateProgress();
}

function clearForm() {
  document.getElementById("subject").value = "";
  document.getElementById("topic").value = "";
  document.getElementById("duration").value = "";
}

function updateProgress() {
  const total = tasks.length;
  if (total === 0) {
    progressFill.style.width = "0%";
    progressText.textContent = "0% completed";
    return;
  }

  const percent = Math.round((completedCount / total) * 100);
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}% completed`;
}

// Scroll animations
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.2 }
);
sections.forEach((section) => observer.observe(section));