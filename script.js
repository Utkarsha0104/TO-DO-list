// 1. Get DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// 2. Function to add a new task
function addTask() {
    // Get input value
    const taskText = taskInput.value.trim();

    // If input is not empty
    if (taskText !== "") {
        // Create new list item (li)
        const listItem = document.createElement('li');

        // Create span for task text
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        // Create div for buttons
        const buttonDiv = document.createElement('div');
        buttonDiv.classList.add('task-buttons');

        // Create Complete button
        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Complete';
        completeBtn.classList.add('complete-btn');
        // Add event listener for complete button
        completeBtn.addEventListener('click', markComplete);

        // Create Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        // Add event listener for delete button
        deleteBtn.addEventListener('click', deleteTask);

        // Append span and buttons to the list item
        listItem.appendChild(taskSpan);
        buttonDiv.appendChild(completeBtn);
        buttonDiv.appendChild(deleteBtn);
        listItem.appendChild(buttonDiv);

        // Append list item to the task list
        taskList.appendChild(listItem);

        // Clear the input field
        taskInput.value = '';
    } else {
        alert('Please enter a task!');
    }
}

// 3. Function to mark a task as complete
function markComplete(event) {
    // 'event.target' is the button that was clicked
    // 'event.target.parentNode' is the div containing the buttons
    // 'event.target.parentNode.parentNode' is the li element
    const listItem = event.target.parentNode.parentNode;
    listItem.classList.toggle('completed'); // Toggle the 'completed' class
}

// 4. Function to delete a task
function deleteTask(event) {
    // 'event.target.parentNode.parentNode' is the li element
    const listItem = event.target.parentNode.parentNode;
    taskList.removeChild(listItem); // Remove the li from the ul
}

// 5. Attach event listeners to main controls
addTaskBtn.addEventListener('click', addTask);

// Optional: Add task on Enter key press
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});