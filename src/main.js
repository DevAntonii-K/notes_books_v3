import { getTasks, getTheme } from "./js/local-storage-api";
import refs from "./js/refs";
import { renderList } from "./js/render-tasks";
import * as tasks from './js/tasks'
import { changeTheme } from "./js/theme-switcher";


//зібрати дані з форми
document.addEventListener('DOMContentLoaded', (e) => {
  const tasks = getTasks();
  if (tasks.length > 0) {
    renderList(tasks);
  }
  // if (getTheme() === 'theme-light') {
  //   // if (!document.body.classList.contains(getTheme())) {
  //   //   console.log(document.body.classList);
  //   //   changeTheme();
      
  //   // }
  //   changeTheme();
  // }
})
refs.form.addEventListener('submit', tasks.addItem);
refs.list.addEventListener('click', tasks.deleteItem)
refs.themeBtn.addEventListener('click', changeTheme)






//зберігаємо тему в ЛС
