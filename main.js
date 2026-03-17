const menu = document.getElementById('menu');
const sideMenu = document.getElementById('side-menu');
function toggle() {
    menu.classList.toggle('open');
    sideMenu.classList.toggle('hide');
}

menu.addEventListener('click', toggle);