let AT = document.getElementById("AT")
let List = document.getElementById("List")
let newForm=document.createElement("div")
newForm.className="formTask"
newForm.innerHTML =`
    <input type="text" placeholder="Title">

<input type="text" placeholder="Description">

<input type="date">

<select>
    <option value="To do">To do</option>
    <option value="In progress">In progress</option>
    <option value="Done">Done</option>
</select>

<button id="createBtn" class="addBtn">Add</button>

<button type="reset" class="clearBtn">Clear</button>
`

newForm.classList.add("hidden")
List.appendChild(newForm)

let tasks =[]
let editIndex =-1
let inputs = newForm.querySelectorAll("input")
let titleInput = inputs[0]
let descInput = inputs[1]
let dateInput = inputs[2]
let select = newForm.querySelector("select")
let createBtn=document.getElementById("createBtn")

function createTask(title,description,status,delai){
    return {title,description,status,delai,date : new Date().toLocaleString("fr-FR")}
}
createBtn.addEventListener("click",()=>{
    if(titleInput.value==""){
        alert("enter title")
        return
    }
    if(dateInput.value=="" && editIndex ==-1){
        alert("enter deadline")
        return
    }
    if(editIndex==-1){
        let task = createTask(titleInput.value,
            descInput.value,
            select.value,
            dateInput.value
        )
        tasks.push(task)
    }else{
        tasks[editIndex].title = titleInput.value;
        tasks[editIndex].description = descInput.value;
        tasks[editIndex].status = select.value;
        editIndex = -1;
    }
     showtasks();

    titleInput.value = "";
    descInput.value = "";
    dateInput.value = "";
    dateInput.disabled = false;
    select.selectedIndex = 0;
    let formTask=document.getElementById("formTask")
});

function showtasks(){
    
    let todo = document.getElementById("todo")
    let progress = document.getElementById("inprogress")
    let done = document.getElementById("done");

    todo.innerHTML = "";
    progress.innerHTML = "";
    done.innerHTML = "";

    let todoCount = 0;
    let progressCount = 0;
    let doneCount = 0;

    tasks.forEach((task, index) => {

        let card = document.createElement("div");
        card.className = "card";

        if (task.status == "To do") {
            todoCount++;
            card.classList.add("red");
        }

        if (task.status == "In progress") {
            progressCount++;
            card.classList.add("orange");
        }

        if (task.status == "Done") {
            doneCount++;
            card.classList.add("green");
        }
        card.innerHTML = `
            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p style="color:gray;font-size:13px;">
                Créé le : ${task.date}
            </p>

            <p style="color:red;font-size:13px;">
                Délai : ${task.delai}
            </p>

            <div class="actions">
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
            `

            let editBtn = card.querySelector(".edit")
            let deleteBtn = card.querySelector(".delete")
            deleteBtn.addEventListener("click",()=>{
                tasks.splice(index,1)
                showtasks()
            })
            editBtn.addEventListener("click",()=>{
                titleInput.value = task.title
                descInput.value = task.description
                dateInput.value = task.delai
                dateInput.disabled = true
                select.value = task.status
                editIndex = index
                newForm.classList.remove("hidden")
            })
            if (task.status == "To do") {
            todo.appendChild(card)
        }

        if (task.status == "In progress") {
            progress.appendChild(card)
        }

        if (task.status == "Done") {
            done.appendChild(card)
        }
})

    document.getElementById("todoCount").textContent = "| " + todoCount
    document.getElementById("inprogressCount").textContent = "| " + progressCount
    document.getElementById("doneCount").textContent = "| " + doneCount
}
AT.addEventListener("click", () => {

    titleInput.value = ""
    descInput.value = ""
    dateInput.value = ""
    dateInput.disabled = false
    select.selectedIndex = 0

    editIndex = -1

    newForm.classList.toggle("hidden")

});
let srt = document.getElementById("srt")

if (srt) {

    srt.addEventListener("click", () => {

        tasks.sort((a, b) => new Date(a.delai) - new Date(b.delai))

        showtasks();

    });

}
