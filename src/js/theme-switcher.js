import { saveTheme } from "./local-storage-api";

export function changeTheme() {
    //треба змінити на баді класи theme-dark theme-light
    document.documentElement.classList.toggle('theme-dark');
    document.documentElement.classList.toggle('theme-light');
    saveTheme(document.documentElement.classList[0]);
    console.log(document.documentElement.classList);
    
}