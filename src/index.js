console.log(`Magnets!!! Yo!!`);

import "./styles/styles.css";
import "./styles/home.css";
import "./styles/menu.css";
import "./styles/reserve.css";

import {loadHome} from "./scripts/home.js";
import {loadMenu} from "./scripts/menu.js";
import {loadReserve} from "./scripts/reserve.js";


let content = document.querySelector(`#content`);

let homeBtn = document.querySelector(`#home-btn`);
let menuBtn = document.querySelector(`#menu-btn`);
let reserveBtn = document.querySelector(`#reserve-btn`);

content.replaceChildren();
content.appendChild(loadHome());

homeBtn.addEventListener(`click`, () => {
    content.replaceChildren();
    content.appendChild(loadHome());
});

menuBtn.addEventListener(`click`, () => {
    content.replaceChildren();
    content.appendChild(loadMenu());
});

reserveBtn.addEventListener(`click`, () => {
    content.replaceChildren();
    content.appendChild(loadReserve());
});