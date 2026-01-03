let slots = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0]; 
// 0 = Free, 1 = Occupied (slot 3 occupied for demo)

let selectedSlot = null;
let ratePerHour = 50;

window.onload = displaySlots;

function displaySlots() {
    let slotDiv = document.getElementById("slots");
    slotDiv.innerHTML = "";

    slots.forEach((status, index) => {
        let div = document.createElement("div");
        div.innerText = index + 1;
        div.classList.add("slot");

        if (status === 0) {
            div.classList.add("free");
            div.onclick = () => selectSlot(index);
        } else {
            div.classList.add("occupied");
        }

        slotDiv.appendChild(div);
    });
}

function selectSlot(index) {
    if (slots[index] === 1) return;

    selectedSlot = index;
    displaySlots();

    document.querySelectorAll(".slot")[index]
        .classList.add("selected");
}

function bookSlot() {
    if (selectedSlot === null) {
        alert("Please select a slot");
        return;
    }

    let duration = document.getElementById("duration").value;
    let bill = duration * ratePerHour;

    slots[selectedSlot] = 1;

    localStorage.setItem("slot", selectedSlot + 1);
    localStorage.setItem("duration", duration);
    localStorage.setItem("bill", bill);

    window.location.href = "bill.html";
}