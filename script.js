const taskText = input.value.trim();
  if (taskText === '') return;

  const taskItem = document.createElement('li');
  taskItem.className = 'todo-item';

  const taskContent = document.createElement('span');
  taskContent.textContent = taskText;

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Delete';

  deleteButton.addEventListener('click', () => {
    taskItem.remove();
  });

  taskItem.addEventListener('click', () => {
    taskItem.classList.toggle('completed');
  });

  taskItem.appendChild(taskContent);
  taskItem.appendChild(deleteButton);
  todoList.appendChild(taskItem);

  input.value = '';