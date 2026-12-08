
"use strict";

/* =================================
   NOW NEST — Main JavaScript
================================= */

document.addEventListener("DOMContentLoaded", () => {
  console.log("NOW NEST is ready!");

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Footer year
  const footerYear = document.querySelector(".footer small");

  if (footerYear) {
    footerYear.textContent =
      `© ${new Date().getFullYear()} NOW NEST. Built with purpose.`;
  }

  // Feature cards
  document.querySelectorAll(".feature-card").forEach(card => {
    card.setAttribute("tabindex", "0");
  });

  // DAILY ORGANISER
  const taskInput = document.getElementById("taskInput");
  const addTaskButton = document.getElementById("addTaskButton");
  const taskList = document.getElementById("taskList");
  const taskCount = document.getElementById("taskCount");
  const completedCount = document.getElementById("completedCount");
  const emptyMessage = document.getElementById("emptyMessage");

  if (!taskInput || !addTaskButton || !taskList) return;

  let tasks = [];

  try {
    tasks = JSON.parse(localStorage.getItem("nownest-tasks")) || [];
    if (!Array.isArray(tasks)) tasks = [];
  } catch {
    tasks = [];
  }

  function saveTasks() {
    localStorage.setItem("nownest-tasks", JSON.stringify(tasks));
  }

  function updateTasks() {
    taskList.replaceChildren();

    tasks.forEach((task, index) => {
      const item = document.createElement("li");
      if (task.completed) item.classList.add("completed");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", "Mark task complete");

      checkbox.addEventListener("change", () => {
        tasks[index].completed = checkbox.checked;
        saveTasks();
        updateTasks();
      });

      const name = document.createElement("span");
      name.className = "task-name";
      name.textContent = task.text;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-task";
      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute("aria-label", "Delete " + task.text);

      deleteButton.addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        updateTasks();
      });

      item.append(checkbox, name, deleteButton);
      taskList.appendChild(item);
    });

    const completed = tasks.filter(task => task.completed).length;

    if (taskCount) {
      taskCount.textContent = `${tasks.length} tasks`;
    }

    if (completedCount) {
      completedCount.textContent = `${completed} completed`;
    }

    if (emptyMessage) {
      emptyMessage.hidden = tasks.length > 0;
    }
  }

  function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
      taskInput.focus();
      return;
    }

    tasks.push({
      text: text,
      completed: false
    });

    saveTasks();
    taskInput.value = "";
    updateTasks();
    taskInput.focus();
  }

  addTaskButton.addEventListener("click", addTask);

  taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      addTask();
    }
  });

  updateTasks();
});
