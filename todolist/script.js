"use strict";
class TodoApp {
    tasks = [];
    constructor() {
        this.loadTasks();
        const addBtn = document.getElementById("addTaskBtn");
        addBtn.addEventListener("click", () => this.addTask());
        this.renderTasks();
    }
    addTask() {
        const taskNameInput = document.getElementById("taskName");
        const dueDateInput = document.getElementById("dueDate");
        const name = taskNameInput.value.trim();
        const dueDate = dueDateInput.value;
        if (!name || !dueDate) {
            alert("Please enter task name and due date");
            return;
        }
        const task = {
            id: Date.now(),
            name,
            dueDate,
            completed: false
        };
        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        taskNameInput.value = "";
        dueDateInput.value = "";
    }
    toggleTask(id) {
        this.tasks = this.tasks.map(task => task.id === id
            ? { ...task, completed: !task.completed }
            : task);
        this.saveTasks();
        this.renderTasks();
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.renderTasks();
    }
    saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(this.tasks));
    }
    loadTasks() {
        const storedTasks = localStorage.getItem("tasks");
        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
        }
    }
    renderTasks() {
        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";
        this.tasks.forEach(task => {
            const li = document.createElement("li");
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.addEventListener("change", () => {
                this.toggleTask(task.id);
            });
            const taskInfo = document.createElement("div");
            taskInfo.className = "task-info";
            if (task.completed) {
                taskInfo.classList.add("completed");
            }
            taskInfo.innerHTML = `
                <strong>${task.name}</strong><br>
                Due: ${task.dueDate}
            `;
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener("click", () => {
                this.deleteTask(task.id);
            });
            li.appendChild(checkbox);
            li.appendChild(taskInfo);
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }
}
new TodoApp();
