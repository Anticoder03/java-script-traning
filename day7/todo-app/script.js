var task = document.getElementById("task")
var task_btn = document.getElementById("task_btn");
var task_list = document.getElementById("task_list");
var deleteButton = document.getElementsByClassName("markTask");


task_btn.addEventListener("click",function(){
    if (task.value === ""){
        alert("add some task.")
        return;
    }
    const row = document.createElement("tr");
    const taskCell = document.createElement("td");
    taskCell.textContent = task.value;

    const actionCell = document.createElement("td");
    const completedButton = document.createElement("button");
    completedButton.textContent = "Done";
    completedButton.classList.add("btn-solid","theme-primary", "markTask");

    actionCell.appendChild(completedButton);

    row.appendChild(taskCell);
    row.appendChild(actionCell);

    task_list.appendChild(row);

    task.value = "";
    
for (var i=0;i<deleteButton.length;i++){
    deleteButton[i].addEventListener("click",function(){
        this.parentElement.parentElement.remove();
    })
}
});

