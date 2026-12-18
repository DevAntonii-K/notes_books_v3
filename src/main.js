import refs from "./js/refs";
import * as tasks from './js/tasks'

//зібрати дані з форми
refs.form.addEventListener('submit', tasks.addItem);
refs.list.addEventListener('click', tasks.deleteItem)





//відмалювати дані з форми на сторінку
//передати в ЛС
//отримати дані з ЛС
//з отриманих даних відмалювати список на сторінці при перезавантаженні
//видалення зі сторінки однієї картки
//видалення з ЛС однієї картки
//Міняємо тему
//зберігаємо тему в ЛС
