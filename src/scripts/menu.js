import { hotCoffees, coldCoffees, frappes, nonCoffees, pastries, savories } from "./menu-list";

export function loadMenu(){

    function createCell(content){
        let newCell = document.createElement("div");
        newCell.classList.add("menu-cell");

        if(typeof content == "string"){
            newCell.textContent = content;
            newCell.classList.add("menu-category");
        }else{
            newCell.appendChild(content);
        }    

        return newCell;
    }

    function extractMenu(list){

        let newCell = document.createDocumentFragment();

        for(let item of list){
            
            let newItem = document.createElement("div");
            newItem.classList.add(`item`);

            let newItemName = document.createElement("span");
            newItemName.textContent = item.name; 
            newItemName.classList.add(`item-name`);

            let newItemPrice = document.createElement("span");
            newItemPrice.textContent = item.price; 
            newItemName.classList.add(`item-price`);

            newItem.appendChild(newItemName);
            newItem.appendChild(newItemPrice);

            newCell.appendChild(newItem);
        }

        return newCell;
    }

    let menuContainer = document.createElement("div");
    menuContainer.id = "menu-container";

    let menuGrid = document.createElement("div");
    menuGrid.id = "menu-grid";

    menuGrid.appendChild(createCell("Hot Coffee"));
    menuGrid.appendChild(createCell(extractMenu(hotCoffees)));

    menuGrid.appendChild(createCell(extractMenu(coldCoffees)));
    menuGrid.appendChild(createCell("Cold Coffee"));

    menuGrid.appendChild(createCell("Frappe"));
    menuGrid.appendChild(createCell(extractMenu(frappes)));

    menuGrid.appendChild(createCell(extractMenu(nonCoffees)));
    menuGrid.appendChild(createCell("Non-Coffee"));

    menuGrid.appendChild(createCell("Pastries"));
    menuGrid.appendChild(createCell(extractMenu(pastries)));

    menuGrid.appendChild(createCell(extractMenu(savories)));
    menuGrid.appendChild(createCell("Savories"));

    menuContainer.appendChild(menuGrid);
    return menuContainer;
}