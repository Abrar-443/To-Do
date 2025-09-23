const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      // Create list item
      const li = document.createElement("li");

      // Task container with checkbox + text
      const taskDiv = document.createElement("div");
      taskDiv.className = "task";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";

      const span = document.createElement("span");
      span.textContent = taskText;

      taskDiv.appendChild(checkbox);
      taskDiv.appendChild(span);

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "X";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => li.remove();

      li.appendChild(taskDiv);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);

      // Clear input
      taskInput.value = "";
      taskInput.focus();
    }

    // Optional: Add task by pressing Enter key
    taskInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") addTask();
    });