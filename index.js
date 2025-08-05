function addTask() {
      const input = document.getElementById('taskInput');
      const taskText = input.value.trim();
      if (taskText === "") {
        alert("Please enter a task.");
        return;
      }
      const li = document.createElement('li');

      const span = document.createElement('span');
      span.innerText = taskText;

      const actions = document.createElement('div');
      actions.className = 'actions';

      const completeBtn = document.createElement('button');
      completeBtn.className = 'complete-btn';
      completeBtn.innerText = '✓';
      completeBtn.onclick = function () {
        li.classList.toggle('completed');
      };
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerText = '🗑';
      deleteBtn.onclick = function () {
        li.remove();
      };
      actions.appendChild(completeBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(actions);

      document.getElementById('taskList').appendChild(li);
      input.value = '';
    }
    document.getElementById('taskInput').addEventListener('keypress', function (e) {
      if (e.key === 'Enter') {
        addTask();
      }
    });