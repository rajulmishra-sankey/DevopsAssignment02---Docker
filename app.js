document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');
    const showAllBtn = document.getElementById('show-all');
    const showActiveBtn = document.getElementById('show-active');
    const showCompletedBtn = document.getElementById('show-completed');

    let todos = JSON.parse(localStorage.getItem('todos') || '[]');
    let filter = 'all';

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function renderTodos() {
        list.innerHTML = '';
        let filtered = todos.filter(todo => {
            if (filter === 'active') return !todo.completed;
            if (filter === 'completed') return todo.completed;
            return true;
        });
        filtered.forEach((todo, idx) => {
            const li = document.createElement('li');
            if (todo.completed) li.classList.add('completed');

            const textSpan = document.createElement('span');
            textSpan.className = 'todo-text';
            textSpan.textContent = todo.text;

            const btns = document.createElement('div');
            btns.className = 'action-btns';

            const completeBtn = document.createElement('button');
            completeBtn.className = 'complete-btn';
            completeBtn.textContent = todo.completed ? 'Undo' : 'Done';
            completeBtn.onclick = function() {
                todos[idx].completed = !todos[idx].completed;
                saveTodos();
                renderTodos();
            };

            const editBtn = document.createElement('button');
            editBtn.className = 'edit-btn';
            editBtn.textContent = 'Edit';
            editBtn.onclick = function() {
                const newText = prompt('Edit task:', todo.text);
                if (newText !== null && newText.trim() !== '') {
                    todos[idx].text = newText.trim();
                    saveTodos();
                    renderTodos();
                }
            };

            const delBtn = document.createElement('button');
            delBtn.className = 'delete-btn';
            delBtn.textContent = 'Delete';
            delBtn.onclick = function() {
                todos.splice(idx, 1);
                saveTodos();
                renderTodos();
            };

            btns.appendChild(completeBtn);
            btns.appendChild(editBtn);
            btns.appendChild(delBtn);

            li.appendChild(textSpan);
            li.appendChild(btns);
            list.appendChild(li);
        });
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const task = input.value.trim();
        if (task) {
            todos.push({ text: task, completed: false });
            saveTodos();
            renderTodos();
            input.value = '';
        }
    });

    showAllBtn.addEventListener('click', function() {
        filter = 'all';
        setActiveFilter();
        renderTodos();
    });
    showActiveBtn.addEventListener('click', function() {
        filter = 'active';
        setActiveFilter();
        renderTodos();
    });
    showCompletedBtn.addEventListener('click', function() {
        filter = 'completed';
        setActiveFilter();
        renderTodos();
    });

    function setActiveFilter() {
        showAllBtn.classList.toggle('active', filter === 'all');
        showActiveBtn.classList.toggle('active', filter === 'active');
        showCompletedBtn.classList.toggle('active', filter === 'completed');
    }

    setActiveFilter();
    renderTodos();
});
