


let s = document.getElementById("submit");
s.addEventListener("click", (e) => {
  e.preventDefault();
  let titleValue = title.value.trim();
  let descValue = desc.value.trim();

  if (!titleValue || !descValue) return;

  // Save each task as separate key-value in localStorage
  localStorage.setItem(titleValue, descValue);

  renderTasks();
  title.value = "";
  desc.value = "";
});

function renderTasks() {
  let todoValue = document.getElementById("todo");
  let html = "";

  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    let value = localStorage.getItem(key);

    html += `
      <div class=" mb-3 p-3 border border-warning rounded">
        <h4>${key}</h4>
        <div class ="d-flex justify-content-between">
        <p>${value}</p>
        <div class="d-flex flex-sm-row flex-column gap-2">
        <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="editTask('${key}')" class="btn btn-sm">Edit</button>
        <button onclick="deleteTask('${key}')" class="btn btn-sm ">Delete</button>
        </div>
      </div>
      </div>
    `;
  }

  todoValue.innerHTML = html;
}
function editTask(key) {
  let currentDesc = localStorage.getItem(key);

  // Fill the form with existing data for editing
  document.getElementById("title").value = key;
  document.getElementById("desc").value = currentDesc;

  // Remove the old entry so it doesn't duplicate when saving
  localStorage.removeItem(key);
}

function deleteTask(key) {
  localStorage.removeItem(key);
  renderTasks();
}

renderTasks();

 let d = document.getElementById("deleteBtn")
d.addEventListener("click",(e)=>{
  e.preventDefault()
  localStorage.clear();
  todo.innerHTML =""
})