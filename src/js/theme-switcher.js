import { saveTheme } from "./local-storage-api";

export function changeTheme() {
    //треба змінити на баді класи theme-dark theme-light
    document.body.classList.toggle('theme-dark');
    document.body.classList.toggle('theme-light');
    saveTheme(document.body.classList[0])
}