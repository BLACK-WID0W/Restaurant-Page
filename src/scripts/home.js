export function loadHome(){
    let homeContainer = document.createElement("div");
    homeContainer.id = "home-container";

    let homeText = document.createElement("div");
    homeText.id = "home-text";
    homeText.textContent = "Rich & Pour";

    let contactText = document.createElement("div");
    contactText.id = "contact-text"

    let contactName = document.createElement("span");
    contactName.textContent = "Carmy Berzatto";
    let contactNumber = document.createElement("span");
    contactNumber.textContent = "(913)589-2202";
    let location = document.createElement("span");
    location.textContent = "3556 W Belmont Ave, Chicago, Ill, USA";

    contactText.appendChild(contactName);
    contactText.appendChild(contactNumber);
    contactText.appendChild(location);

    homeContainer.appendChild(homeText);
    homeContainer.appendChild(contactText);
    return homeContainer;
}