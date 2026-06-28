document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
    let input = document.getElementById("noteText");
    let noteValue = input.value.trim();
    if (noteValue === "") return alert("Pehle kuch likho!");

    let notes = localStorage.getItem("notes") ? JSON.parse(localStorage.getItem("notes")) : [];
    notes.push(noteValue);
    localStorage.setItem("notes", JSON.stringify(notes));
    
    input.value = "";
    loadNotes();
}

function loadNotes() {
    let list = document.getElementById("notesList");
    list.innerHTML = "";
    let notes = localStorage.getItem("notes") ? JSON.parse(localStorage.getItem("notes")) : [];
    
    notes.forEach((note, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${note} <button class="delete-btn" onclick="deleteNote(${index})">X</button>`;
        list.appendChild(li);
    });
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes"));
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    loadNotes();
}
