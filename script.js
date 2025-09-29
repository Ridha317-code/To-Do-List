function addTask() {
    const taskInput = document.getElementById('newTask');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const taskList = document.getElementById('taskList');
    
    // Create task container
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task in-progress'; // default status: In Progress

    // Create task text
    const span = document.createElement('span');
    span.textContent = taskText;

    // Create status dropdown for the task
    const select = document.createElement('select');
    const statuses = [
        {value: 'in-progress', text: 'In Progress'},
        {value: 'completed', text: 'Completed'},
        {value: 'not-completed', text: 'Not Completed'}
    ];
    statuses.forEach(status => {
        const option = document.createElement('option');
        option.value = status.value;
        option.text = status.text;
        select.appendChild(option);
    });

    // Change color on dropdown change
    select.addEventListener('change', function() {
        taskDiv.className = 'task ' + this.value;
    });

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'edit-btn';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', function() {
        const newText = prompt('Edit your task:', span.textContent);
        if (newText !== null && newText.trim() !== '') {
            span.textContent = newText.trim();
        }
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function() {
        taskList.removeChild(taskDiv);
    });

    // Append elements
    const rightContainer = document.createElement('div');
    rightContainer.appendChild(select);
    rightContainer.appendChild(editBtn);
    rightContainer.appendChild(deleteBtn);

    taskDiv.appendChild(span);
    taskDiv.appendChild(rightContainer);
    taskList.appendChild(taskDiv);

    taskInput.value = '';
}
