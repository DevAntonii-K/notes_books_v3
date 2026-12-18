import { renderTask } from "./render-tasks";
import * as storage from './local-storage-api';

//ДОДАВАННЯ
export function addItem(e) {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
    const data = {
        id: Date.now(),
        title: formData.get('taskName'),
        desc: formData.get('taskDescription')
    } 

    if (!data.title || !data.desc) {
        return alert('Fill all fields')
    }
        //відмалюуй дані на сторінці
        renderTask(data);
        //збережи дані в ЛС
        storage.saveTask(data);
        
        e.currentTarget.reset();
}


export function deleteItem(e) {
    if(e.target.nodeName !== 'BUTTON'){
        return;
    }
    const item = e.target.closest('li');
    const itemId = item.dataset.id;
    storage.deleteTask(Number(itemId));
    item.remove();
}