let counter = 0;
const counterDisplay = document.getElementById("counter");
const incrementar = document.getElementById("incrementar");
const decrementar = document.getElementById("decrementar");

incrementar.addEventListener("click", () => {
    counter++;
    counterDisplay.textContent = counter;
});

decrementar.addEventListener("click", () => {
    if (counter > 0) {
        counter--;
        counterDisplay.textContent = counter;
    } else {
        alert("O contador já está em 0!");
    }
});

const textInput = document.getElementById("textInput");
const output = document.getElementById("output");
const charCount = document.getElementById("charCount");

textInput.addEventListener("input", () => {
    const text = textInput.value.replace(/\s/g, "");
    charCount.textContent = text.length;
});

textInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && textInput.value.trim() !== "") {
        const p = document.createElement("p");
        p.textContent = textInput.value;
        output.appendChild(p);
        textInput.value = "";
        charCount.textContent = "0";
    }
});

const addItemBtn = document.getElementById("addItem");
const itemType = document.getElementById("itemType");

resetBtn.addEventListener("click", () => {
    const list = document.createElement(itemType.value);
    for (let i = 1; i <= 3; i++) {
        const li = document.createElement("li");
        li.textContent = `Item ${i}`;
        list.appendChild(li);
    }
    output.appendChild(list);
});

const reset = document.getElementById("reset");
reset.addEventListener("click", () => {
    counter = 0;
    counterDisplay.textContent = "0";
    textInput.value = "";
    charCount.textContent = "0";
    output.innerHTML = "";
});