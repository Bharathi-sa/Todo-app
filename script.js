const input = document.getElementById("taskInput");
const date = document.getElementById("dateInput");
const add = document.getElementById("addBtn");
const list = document.getElementById("list");
const empty = document.getElementById("empty");
const count = document.getElementById("count");
const toggle = document.getElementById("toggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let dark = JSON.parse(localStorage.getItem("dark")) || false;

if (dark) document.body.classList.add("dark");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("dark", JSON.stringify(dark));
}

function render() {
  list.innerHTML = "";
  count.textContent = `${tasks.length} tasks`;

  tasks.forEach((t, i) => {
    const li = document.createElement("li");
    if (t.done) li.classList.add("done");

    const task = document.createElement("div");
    task.className = "task";
    task.innerHTML = `${t.text}<small>${t.date || "No due date"}</small>`;
    task.onclick = () => toggleDone(i);

    const actions = document.createElement("div");
    actions.className = "actions";

    const edit = document.createElement("span");
    edit.textContent = "✏️";
    edit.onclick = () => {
      const text = prompt("Edit task", t.text);
      if (text) t.text = text;
      save(); render();
    };

    const del = document.createElement("span");
    del.textContent = "🗑️";
    del.onclick = () => {
      tasks.splice(i,1);
      save(); render();
    };

    actions.append(edit, del);
    li.append(task, actions);
    list.appendChild(li);
  });

  empty.style.display = tasks.length ? "none" : "block";
  save();
}

function toggleDone(i) {
  tasks[i].done = !tasks[i].done;
  render();
}

add.onclick = () => {
  if (!input.value.trim()) return;
  tasks.push({ text: input.value, date: date.value, done: false });
  input.value = "";
  date.value = "";
  render();
};

toggle.onclick = () => {
  dark = !dark;
  document.body.classList.toggle("dark");
  save();
};

render();
