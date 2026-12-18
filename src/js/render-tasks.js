import refs from "./refs"

function createMarkup({title, desc, id}) {
    return `<li class="task-list-item" data-id=${id}>
      <button class="task-list-item-btn">Delete</button>
      <h3>${title}</h3>
      <p>${desc}</p>
  </li>`
}

export function renderTask(data) {
    refs.list.insertAdjacentHTML('afterbegin', createMarkup(data))
}

export function renderList(arr) {
    const sortedArray = arr.toSorted((a, b) => b.id - a.id);
    refs.list.innerHTML = sortedArray.map((el) => createMarkup(el)).join('')
}