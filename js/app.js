"use strict"
const $ = document;
const itemsMenu = $.querySelectorAll('.menu_items');
const bgClickItemsMenu = $.querySelector('.menu_bg');

itemsMenu.forEach(el => el.onmouseenter = event => {
    bgClickItemsMenu.style.left = event.target.offsetLeft - 8 + 'px';
    bgClickItemsMenu.style.width = event.target.offsetWidth + 15 + 'px';
    bgClickItemsMenu.className = 'menu_bg_enibel'
})