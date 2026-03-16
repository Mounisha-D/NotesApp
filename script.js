const addBtn = document.getElementById("addNoteBtn");
const modal = document.getElementById("noteModal");
const saveBtn = document.getElementById("saveNote");
const cancelBtn = document.getElementById("cancelNote");
const noteInput = document.getElementById("noteInput");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes(){
notesContainer.innerHTML="";

notes.forEach((note,index)=>{

const noteDiv=document.createElement("div");
noteDiv.className="note";

const textarea=document.createElement("textarea");
textarea.value=note;

textarea.addEventListener("change",()=>{
notes[index]=textarea.value;
saveNotes();
});

const deleteBtn=document.createElement("button");
deleteBtn.textContent="X";
deleteBtn.className="delete";

deleteBtn.onclick=()=>{
notes.splice(index,1);
saveNotes();
renderNotes();
};

noteDiv.appendChild(deleteBtn);
noteDiv.appendChild(textarea);
notesContainer.appendChild(noteDiv);

});
}

addBtn.onclick=()=>{
modal.style.display="flex";
};

cancelBtn.onclick=()=>{
modal.style.display="none";
noteInput.value="";
};

saveBtn.onclick=()=>{
if(noteInput.value.trim()!==""){
notes.push(noteInput.value);
saveNotes();
renderNotes();
noteInput.value="";
modal.style.display="none";
}
};

renderNotes();