// タスクを管理する配列
let tasks = [];
let taskIdCounter = 1;

// DOM要素の取得
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

// イベントリスナーの設定
addButton.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// タスクを追加する関数
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('タスクを入力してください');
        return;
    }

    const task = {
        id: taskIdCounter++,
        text: taskText,
        completed: false
    };

    tasks.push(task);
    taskInput.value = '';
    renderTasks();
}

// タスクを削除する関数
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// タスクの完了状態を切り替える関数
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    }
}

// タスクを編集する関数
function editTask(id) {
    const taskItem = document.querySelector(`[data-id="${id}"]`);
    const taskText = taskItem.querySelector('.task-text');
    const taskEditInput = taskItem.querySelector('.task-edit-input');
    const editButton = taskItem.querySelector('.edit-button');
    const deleteButton = taskItem.querySelector('.delete-button');
    const saveButton = taskItem.querySelector('.save-button');
    const cancelButton = taskItem.querySelector('.cancel-button');

    // 編集モードに切り替え
    taskText.classList.add('editing');
    taskEditInput.classList.add('active');
    taskEditInput.value = taskText.textContent;
    editButton.style.display = 'none';
    deleteButton.style.display = 'none';
    saveButton.style.display = 'inline-block';
    cancelButton.style.display = 'inline-block';

    taskEditInput.focus();
}

// タスクの編集を保存する関数
function saveTask(id) {
    const taskItem = document.querySelector(`[data-id="${id}"]`);
    const taskEditInput = taskItem.querySelector('.task-edit-input');
    const newText = taskEditInput.value.trim();

    if (newText === '') {
        alert('タスクを入力してください');
        return;
    }

    const task = tasks.find(task => task.id === id);
    if (task) {
        task.text = newText;
        renderTasks();
    }
}

// タスクの編集をキャンセルする関数
function cancelEdit(id) {
    renderTasks();
}

// タスクをレンダリングする関数
function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-state">タスクがありません。新しいタスクを追加してください。</li>';
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item${task.completed ? ' completed' : ''}`;
        li.setAttribute('data-id', task.id);

        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <input type="text" class="task-edit-input">
            <div class="task-actions">
                <button class="edit-button" onclick="editTask(${task.id})">編集</button>
                <button class="delete-button" onclick="deleteTask(${task.id})">削除</button>
                <button class="save-button" style="display: none;" onclick="saveTask(${task.id})">保存</button>
                <button class="cancel-button" style="display: none;" onclick="cancelEdit(${task.id})">キャンセル</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// 初期表示
renderTasks();
