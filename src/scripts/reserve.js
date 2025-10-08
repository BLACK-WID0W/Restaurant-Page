export function loadReserve(){

    let reserveContainer = document.createElement("div");
    reserveContainer.id = "reserve-container";

    let formContainer = document.createElement("form");
    formContainer.id = "form-container";

    let formLabel = document.createElement("div");
    formLabel.id = "form-label";
    formLabel.textContent = "Reserve your seat!";

    function createField(fieldType, fieldId, fieldLabel){
        let newDiv = document.createElement("div");

        let newLabel = document.createElement("div");
        newLabel.textContent = fieldLabel;
        newLabel.classList.add("input-label");

        let newField = document.createElement("input");
        newField.setAttribute("type", fieldType);
        newField.id = fieldId;

        newDiv.appendChild(newLabel);
        newDiv.appendChild(newField);
        return newDiv;
    }

    reserveContainer.appendChild(formLabel);
    formContainer.appendChild(createField("text", "name-field", "Name:"));
    formContainer.appendChild(createField("number", "seat-field", "Seats:"));
    formContainer.appendChild(createField("date", "date-field", "Date:"));
    formContainer.appendChild(createField("time", "time-field", "Time:"));
    
    let submitBtn = document.createElement("button");
    submitBtn.id = "submit-btn";
    submitBtn.textContent = "Reserve";

    submitBtn.addEventListener('click', () =>{
        document.querySelector("#name-field").value = "";
        document.querySelector("#seat-field").value = "";
        document.querySelector("#date-field").value = "";
        document.querySelector("#time-field").value = "";
    });

    reserveContainer.appendChild(formContainer);
    reserveContainer.appendChild(submitBtn);
    
    return reserveContainer;
}