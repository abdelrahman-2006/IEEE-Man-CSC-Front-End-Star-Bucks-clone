const menu = document.getElementById('menu');
const sideMenu = document.getElementById('side-menu');
const body = document.body;
function toggle() {
    menu.classList.toggle('open');
    sideMenu.classList.toggle('hide');
    body.classList.toggle('no-scroll');
}

menu.addEventListener('click', toggle);