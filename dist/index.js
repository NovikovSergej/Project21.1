"use strict";

/*
   ДЗ 21.1. babel

    Оптимізувати минуле ДЗ із використанням babel
*/

var todos = loadTodos();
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
  var $li = $('<li>').addClass('list-group-item d-flex justify-content-between align-items-center todo-item');
  if (todo.checked) {
    $li.addClass('todo-item--checked');
  }
  var $checkbox = $('<input type="checkbox">').prop('checked', todo.checked).addClass('form-check-input me-2');
  var $span = $('<span>').addClass('todo-item__description flex-grow-1').text(todo.value).css('cursor', 'pointer');
  var $deleteBtn = $('<button>').addClass('btn btn-danger btn-sm').text('Видалити');
  $checkbox.on('change', function () {
    todo.checked = $(this).is(':checked');
    $li.toggleClass('todo-item--checked', todo.checked);
    saveTodos();
  });
  $deleteBtn.on('click', function () {
    todos = todos.filter(function (t) {
      return t !== todo;
    });
    $li.remove();
    saveTodos();
  });
  $span.on('click', function () {
    $('#todoModalBody').text(todo.value);
    var modal = new bootstrap.Modal(document.getElementById('todoModal'));
    modal.show();
  });
  $li.append($checkbox, $span, $deleteBtn);
  $('.js--todos-wrapper').append($li);
}
function attachFormListener() {
  $('.js--form').on('submit', function (e) {
    e.preventDefault();
    var $input = $('.js--form__input');
    var value = $input.val().trim();
    if (value === '') {
      return;
    }
    var newTodo = {
      value: value,
      checked: false
    };
    todos.push(newTodo);
    renderTodo(newTodo);
    saveTodos();
    $input.val('');
  });
}