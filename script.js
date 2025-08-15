const allNotes = []
let noteToEdit = ""
const myModal = document.getElementById('myModal')

const addNote = () => {
    if (note.value === "") {
        alert("PLease enter your input")
    } else {
        allNotes.push(note.value)
        console.log(allNotes);
        note.value = ""
        displayNotes()
    }
}

const deleteNote = (index) => {
    // alert("You have deleted this item sucessfully")
    // console.log("Done");

    const confirmMsg = confirm("Are you sure you want to delete this item from cart?")
    console.log(confirmMsg);
    if (confirmMsg == true) {
        allNotes.splice(index, 1)
        displayNotes()
    } else {
        displayNotes()
    }
}

const editNote = (item, i) => {
    // alert("Edit button is working")
    console.log('item', note);

    // this is for updating without modal
    // update.style.display = "block"
    add.style.display = "none"
    note.value = item
    noteToEdit = i

}
const updateNote = () => {
    if (newNote.value === '') {
        alert("Input must not be empty")
    } else {
        allNotes.splice(noteToEdit, 1, newNote.value)
        // update.style.display = "none"
        // add.style.display = "block"
        newNote.value = ""
        exampleModal.style.display = "none"
        displayNotes()
    }
}

const displayNotes = () => {
    show.innerHTML = ""
    allNotes.map((note, i) => {
        show.innerHTML += `
        <div>
        <p>${i + 1}. ${note}</p>
        <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick='editNote(${JSON.stringify(note)}, ${i})' class="btn btn-dark my-3 contianer-fluid">Edit</button>
        <button onclick="deleteNote(${i})" class="btn btn-dark my-3 contianer-fluid">Delete</button>
        </div>
        `
    })
}
