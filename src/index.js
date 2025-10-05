/*
   ДЗ 21.1. babel

    Оптимізувати минуле ДЗ із використанням babel
*/

let todos = loadTodos();

init();

function init() {
    renderAllTodos();
    attachFormListener();
}

function loadTodos() {
    return JSON.parse(sessionStorage.getItem('todos')) || [];
}

function saveTodos() {
    sessionStorage.setItem('todos', JSON.stringify(todos));
}

function renderAllTodos() {
    todos.forEach(renderTodo);
}

function renderTodo(todo) {
    const $li = $('<li>').addClass('list-group-item d-flex justify-content-between align-items-center todo-item');
    if (todo.checked) {
        $li.addClass('todo-item--checked');
    }

    const $checkbox = $('<input type="checkbox">').prop('checked', todo.checked).addClass('form-check-input me-2');
    const $span = $('<span>').addClass('todo-item__description flex-grow-1').text(todo.value).css('cursor', 'pointer');
    const $deleteBtn = $('<button>').addClass('btn btn-danger btn-sm').text('Видалити');

    $checkbox.on('change', function () {
        todo.checked = $(this).is(':checked');
        $li.toggleClass('todo-item--checked', todo.checked);
        saveTodos();
    });

    $deleteBtn.on('click', function () {
        todos = todos.filter(t => t !== todo);
        $li.remove();
        saveTodos();
    });

    $span.on('click', function () {
        $('#todoModalBody').text(todo.value);
        const modal = new bootstrap.Modal(document.getElementById('todoModal'));
        modal.show();
    });

    $li.append($checkbox, $span, $deleteBtn);
    $('.js--todos-wrapper').append($li);
}

function attachFormListener() {
    $('.js--form').on('submit', function (e) {
        e.preventDefault();

        const $input = $('.js--form__input');
        const value = $input.val().trim();
        if (value === '') {
            return;
        }

        const newTodo = { value, checked: false };
        todos.push(newTodo);
        renderTodo(newTodo);
        saveTodos();
        $input.val('');
    });
}
