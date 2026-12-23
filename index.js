

let input_form = document.querySelector("#input-form");
let task = document.querySelector("#task");
let task_list = document.querySelector("#task-list");
let form_btn = document.querySelector("#form_btn");
let task_count = document.querySelector("#task_count");
let complete_count = document.querySelector("#complete_count");
let cancelBtn = document.querySelector("#cancel-btn");


let todos = JSON.parse(localStorage.getItem("todos")) || [];

console.log(todos);

let editTodoId = null;

input_form.addEventListener("submit", (e) => {
    e.preventDefault();
    let taskValue = task.value.trim();
    if (!taskValue) {
        return;

    }

    if (editTodoId) {
        todos = todos.map((todo) => {
            if (todo.id === Number(editTodoId)) {
                return {
                    ...todo, text: taskValue
                }
            }
            return todo;
        })
        localStorage.setItem("todos", JSON.stringify(todos))
        // editTodoId = null;
        // task.value = "";
        // form_btn.textContent = "Add";
        // form_btn.className = " rounded-md border py-2 px-4 bg-[#513aeb] hover:bg-[#432DD7] text-white"
        // cancelBtn.classList.add("hidden");

    }

    else {
        let newTodo = { id: Date.now(), text: taskValue, isCompleted: false }
        todos.push(newTodo);
        localStorage.setItem("todos", JSON.stringify(todos));
        // task.value = "";

    }

    cancelEdit();
    renderTodo();

})

function cancelEdit() {
    editTodoId = null;
    task.value = "";
    form_btn.textContent = "Add";
    form_btn.className = " rounded-md border py-2 px-4 bg-[#513aeb] hover:bg-[#432DD7] text-white"
    cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click",(e)=>{
    cancelEdit();
})



function renderTodo() {
    task_list.innerHTML = "";
    todos.forEach((todo) => {
        let li = document.createElement("li");
        li.dataset.id = `${todo.id}`;
        li.className = "flex items-center justify-between mx-5 text-sm border border-slate-300 p-3 m-4 rounded-md ";
        li.innerHTML = `
                <div class="">
                    <input data-action = "toggle" id="checkbox" type="checkbox" ${todo.isCompleted ? "checked" : ""}>
                    <label for="checkbox" class="pl-1 ${todo.isCompleted ? "line-through text-red-400" : ""}"> ${todo.text}</label>
                </div>
                <div class="flex gap-2 text-xs">
                    <button data-action = "edit" class=" py-0.5 px-1.5 bg-[#f9f0d293] rounded-sm text-amber-500 font-semibold hover:bg-[#f5ebc6ce] ">Edit</button>
                    <button data-action = "delete" class=" py-0.5 px-1.5 bg-[#f3ded893] rounded-sm text-red-500 font-semibold hover:bg-[#edc9c3a2] ">Delete</button>
                </div>
            `
        task_list.append(li);
    })
    task_count.textContent = `TASKS (${todos.length})`;
    complete_count.textContent = `COMPLETED : ${todos.filter((todo) => todo.isCompleted).length}`


}

renderTodo();



//event delegation
task_list.addEventListener("click", (e) => {
    e.stopPropagation();
    let li = e.target.closest("li");
    if (!li) return;
    let id = li.dataset.id;

    let action = e.target.dataset.action;

    if (action === "delete") {
        console.log("deleting....");
        deleteTodo(id);


    }
    else if (action === "edit") {
        console.log("editing...");
        startEdit(id);

    }

    else if (action === "toggle") {
        console.log("checkbox....");
        todos = todos.map((todo) => {
            if (todo.id === Number(id)) {
                return {
                    ...todo, isCompleted: !todo.isCompleted
                }
            }
            return todo;
        })
        localStorage.setItem("todos", JSON.stringify(todos));

    }

    renderTodo();
})


function deleteTodo(id) {
    todos = todos.filter((todo) => {
        if (todo.id !== Number(id)) {
            return todo;

        }
    })
    localStorage.setItem("todos", JSON.stringify(todos));

}

function startEdit(id) {
    editTodoId = id;
    let currTodo = todos.find((todo) => {
        if (todo.id === Number(id)) {
            return todo;

        }

    })

    task.value = currTodo.text;
    form_btn.textContent = "Update";
    form_btn.className = "px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors cursor-pointer";
    cancelBtn.classList.remove("hidden");

}



