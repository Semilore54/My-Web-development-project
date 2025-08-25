// Get references
function Additionofactivities() {
    const input = document.getElementById("T");
    const list = document.getElementById("trend");
    const addBtn = document.getElementById("button");
    const doneBtn = document.getElementById("btn");

    // Allow only letters + spaces while typing
    input.addEventListener("input", () => {
        input.value = input.value.replace(/[^A-Za-z\s]/g, "");
    });

    // Function to add activity
    const activity = input.value.trim();

    if (activity === "") {
        alert("Please enter an activity!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = activity;

    // Add Done button
    const doneButton = document.createElement("button");
    doneButton.innerHTML = "✔";  // tick symbol
    doneButton.classList.add("done-btn");
    doneButton.addEventListener("click", () => {
        li.classList.toggle("done");
    });

    // Add Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
        if (li.classList.contains("done")) {
            list.removeChild(li);
        } else {
            alert("You can only delete an activity after marking it as Done.");
        }
    });

    li.appendChild(doneButton);
    li.appendChild(deleteButton);
    list.appendChild(li);

    input.value = "";
    input.focus();
}

// Function for the "Click on done activities" button
function Clickdone() {
    const items = list.querySelectorAll("li");
    items.forEach(li => {
        li.classList.add("done");
    });
}

// Add activity on Enter key
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        Additionofactivities();
    }
});

