/*
  Створи список справ.
  На сторінці є два інпути які має вводиться назва і текст задачі.
  Після натискання на кнопку "Add" завдання додається до списку #task-list.

  У кожної картки має бути кнопка "Delete", щоб можна було
  прибрати завдання зі списку.
  Список із завданнями має бути доступним після перезавантаження сторінки.

  Розмітка картки задачі
  <li class="task-list-item">
      <button class="task-list-item-btn">Delete</button>
      <h3>Заголовок</h3>
      <p>Текст</p>
  </li>
*/

import { nanoid } from "nanoid";

const refs = {
  formEl: document.querySelector(".header-form"),
  list: document.querySelector(".tasks-list"),
}

refs.formEl.addEventListener('submit', handleAddTask)
refs.list.addEventListener('click', handlerDeleteTask)
document.addEventListener('DOMContentLoaded', initPage)

function handleAddTask(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget)
  const data = {
    id: nanoid(),
    //значення того, що ввів користувач
    title: formData.get('taskName').trim(),
    //значення того, що ввів користувач
    description: formData.get('taskDescription').trim(),
  }
  if (!data.title || !data.description) {
    return alert('Обидва поля повинні бути заповненими')
  }
  renderTask(data); // відмалювання таски в DOM
  saveTask(data); // збереження таски в локал сторідж
  event.currentTarget.reset()
}

function initPage(e) {
  const tasks = getTasks();
  renderList(tasks)
}

function renderList(arr) {
  refs.list.innerHTML = arr.map(({ title, description, id }) => {
    return `<li class="task-list-item" data-id = ${id}>
      <button class="task-list-item-btn">Delete</button>
      <h3>${title}</h3>
      <p>${description}</p>
  </li>`
  }).join('');
}

function renderTask({ title, description, id }) {
  const markup = `<li class="task-list-item" data-id = ${id}>
      <button class="task-list-item-btn">Delete</button>
      <h3>${title}</h3>
      <p>${description}</p>
  </li>`
  refs.list.insertAdjacentHTML('beforeend', markup);
}

function handlerDeleteTask(event) {
  if (event.target.nodeName !== 'BUTTON') return;
  const item = event.target.closest('li');
  const id = item.dataset.id;
  deleteFromLSTask(id);
  item.remove();
}


function saveTask(obj) {
  const tasks = getTasks();
  tasks.push(obj);
  localStorage.setItem("tasks", JSON.stringify(tasks))
}

function deleteFromLSTask(itemId) {
  const tasks = getTasks();
  const filteredTasks = tasks.filter(({ id }) => id !== itemId);
  localStorage.setItem('tasks', JSON.stringify(filteredTasks));
}

function getTasks() {
  const json = localStorage.getItem("tasks");
  const tasks = JSON.parse(json);
  return tasks ? tasks : [];
}
