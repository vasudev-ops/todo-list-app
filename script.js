
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskhead = document.getElementById("taskhead");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");


//Load saved tasks when the page starts.
//localStorage stores text, so JSON.parse turns that text back into an array.

// console.log("Loaded tasks:", tasks);
const savedTasks = localStorage.getItem("todoTasks");
let tasks;

if (savedTasks) {
    tasks = JSON.parse(savedTasks);
} else {
    tasks = [];
}


taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const heading = taskhead.value.trim();
  const taskValue = taskInput.value.trim();

  if (heading === "" && taskValue === "") {
    message.style.color = "red";
    message.textContent = "Enter a task and heading";
    return;
  } else if (heading === "") {
    message.style.color = "red";
    message.textContent = "Enter a heading";
    return;
  } else if (taskValue === "") {
    message.style.color = "red";
    message.textContent = "Enter a task";
    return;
  }

  const task = {
    head: heading,
    text: taskValue,
    completed: false,
  };

  tasks.push(task);

  taskhead.value = "";
  taskInput.value = "";

  message.style.color = "green";
  message.textContent = "Task added.";

  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = "";

  localStorage.setItem("todoTasks", JSON.stringify(tasks));

  tasks.forEach((task, index) => {
    const listItem = document.createElement("li");

    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    const headingElement = document.createElement("h3");
    headingElement.className = "task-heading";
    headingElement.textContent = task.head;

    const descriptionElement = document.createElement("p");
    descriptionElement.className = "task-description";
    descriptionElement.textContent = task.text;

    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.className = "done-button";

    if (task.completed) {
      doneButton.textContent = "Completed";
      doneButton.disabled = true;

      taskContent.style.backgroundColor = "green";
      descriptionElement.style.color = "white";
      headingElement.style.color = "white";
    } else {
      doneButton.textContent = "Done";

      doneButton.addEventListener("click", () => {
        task.completed = true;
        renderTasks();
      });
    }

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      message.textContent = `Task ${index + 1} deleted.`;
      renderTasks();
    });

    const editHeadingButton = document.createElement("button");
    editHeadingButton.type = "button";
    editHeadingButton.className = "edit-button";
    editHeadingButton.textContent = "Edit head";

    editHeadingButton.addEventListener("click", () => {
      const newHeading = prompt("Edit head:", task.head);

      if (newHeading !== null && newHeading.trim() !== "") {
        task.head = newHeading.trim();
        message.style.color="green"
        message.textContent="Edited "
        renderTasks();
      }
    });

    const editDescriptionButton = document.createElement("button");
    editDescriptionButton.type = "button";
    editDescriptionButton.className = "edit-task-button";
    editDescriptionButton.textContent = "Edit task";

    editDescriptionButton.addEventListener("click", () => {
      const newText = prompt("Edit task:", task.text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        message.style.color="green"
        message.textContent="Edited "
        renderTasks();
      }
    });

    const taskActions = document.createElement("div");
    taskActions.className = "task-actions";

    taskActions.appendChild(editHeadingButton);
    taskActions.appendChild(editDescriptionButton);
    taskActions.appendChild(deleteButton);
    taskActions.appendChild(doneButton);

    taskContent.appendChild(taskActions);
    taskContent.appendChild(headingElement);
    taskContent.appendChild(descriptionElement);

    listItem.appendChild(taskContent);
    taskList.appendChild(listItem);
  });
}


// Draw the saved tasks when the page first opens.
renderTasks();
