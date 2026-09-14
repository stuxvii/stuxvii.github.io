import { category as cat } from "./data.js";

function loadCategory(cat, container, data) {
    container.innerHTML = "";
    const box = document.createElement("div");
    box.className = "items-box";
    container.style.display = "flex";

    Object.entries(data[cat]).forEach(([name, { url, desc }]) => {
        const item = document.createElement("div");
        item.className = "item";
        item.innerHTML = `<a class="main_label" href="${url}"><span>${name}</span></a>${desc ? `<span class="desc">${desc}</span>` : ""} `;
        box.append(item);
    });

    container.append(box);
}

const intro = document.getElementById("introHTML").innerHTML;
const content = document.getElementById("content");
const categories = document.getElementById("categories");
const restorebtn = document.getElementById("restore-btn");

const mainPage = () => { content.style.display = ""; loadhtml(intro, content) }
function spaceSelect(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
    }
}
mainPage();

restorebtn.addEventListener("click", mainPage);
restorebtn.addEventListener("keydown", spaceSelect);

for (let key in cat) {
    let el = document.createElement("span");
    el.textContent = key;
    el.tabIndex = 0;
    el.addEventListener("click", () => loadCategory(key, content, cat));
    el.addEventListener("keydown", spaceSelect);
    categories.append(el);
}