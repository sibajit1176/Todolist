interface Task {
    id: number;
    name: string;
    dueDate: string;
    completed: boolean;
}

class TodoApp {
    private tasks: Task[] = [];

    constructor() {
        this.loadTasks();

        const addBtn = document.getElementById(
            "addTaskBtn"
        ) as HTMLButtonElement;

        addBtn.addEventListener("click", () => this.addTask());

        this.renderTasks();
    }

    private addTask(): void {
        const taskNameInput = document.getElementById(
            "taskName"
        ) as HTMLInputElement;

        const dueDateInput = document.getElementById(
            "dueDate"
        ) as HTMLInputElement;

        const name: string = taskNameInput.value.trim();
        const dueDate: string = dueDateInput.value;

        if (!name || !dueDate) {
            alert("Please enter task name and due date");
            return;
        }

        const task: Task = {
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

    private toggleTask(id: number): void {
        this.tasks = this.tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );

        this.saveTasks();
        this.renderTasks();
    }

    private deleteTask(id: number): void {
        this.tasks = this.tasks.filter(
            task => task.id !== id
        );

        this.saveTasks();
        this.renderTasks();
    }

    private saveTasks(): void {
        localStorage.setItem(
            "tasks",
            JSON.stringify(this.tasks)
        );
    }

    private loadTasks(): void {
        const storedTasks = localStorage.getItem("tasks");

        if (storedTasks) {
            this.tasks = JSON.parse(storedTasks);
        }
    }

    private renderTasks(): void {
        const taskList = document.getElementById(
            "taskList"
        ) as HTMLUListElement;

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