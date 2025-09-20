const modal=document.getElementById("taskModal");
const modalTitle=document.getElementById("modalTitle");
const titleInput=document.getElementById("taskTitle");
const textInput=document.getElementById("taskText");
const addButton= document.getElementById("addTaskButton");
const saveButton= document.getElementById("saveButton");
const cancelButton= document.getElementById("cancelButton");
const tasklist = document.getElementById("tasklist");

const taskManeger= (function(){
    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];
   function save(){localStorage.setItem("tasks",JSON.stringify(tasks))}

   return{
    get:()=> tasks,
    add:(task)=>{tasks.push(task);save();},
    remove: (index)=>{tasks.splice(index,1) ; save();},
    update: (index , task)=>{tasks[index] =task; save()},
    complete:(index , bool)=>{tasks[index].complete = bool ? bool :0; save()}
   }
    ;})();

// متغیر برای ویرایش تسک
let editIndex =null;

// تابع باز کردن پاپ آپ
addButton.onclick = () =>{
    editIndex=null;
    modalTitle.textContent="تسک جدید";
    titleInput.value="";
    textInput.value="";
    modal.showModal();
}

// تابع ذخیره تسک

saveButton.onclick = (e)=>{
    e.preventDefault();
    if(!titleInput.value.trim() || !textInput.value.trim()){
        alert("لطفا تمامی فیلدها را پر کنید");
        return;
    }
    const Task={
        title:titleInput.value,
        text:textInput.value,
        date:new Date().toLocaleString("fa-IR"),
        complete:0
    };
   if(editIndex !== null)taskManeger.update(editIndex , Task);
   else taskManeger.add(Task);
   modal.close()
   render();
};

// بستن مودال با دکمه انصراف
cancelButton.onclick=(e)=>{
    e.preventDefault();
    modal.close();
};

// حذف تسک

const deletTasks= (i)=>{
   taskManeger.remove(i);
   render();
}

// تابع رندر برای بارگزاری مجدد اطلاعات

function render(){
    tasklist.innerHTML="";
    taskManeger.get().forEach( (task,i) =>{
    
    const li=document.createElement("li");

    li.className=task.complete ===1 ? "completed " : task.complete===2 ? "not-completed" : "";

    li.innerHTML=`
    <div class="task-item">
        <span class="task-title">${task.title}</span>
        <span class="task-text">${task.text}</span>
        <span class="task-date">${task.date}</span>
        <div class="task-actions">
            <button class="edit-btn " onclick="editTasks(${i})">ویرایش</button>
            <button class="delete-btn" onclick="deletTasks(${i})">حذف</button>
            <button class="plus-btn green" onclick="completeTasks(${i},1)">➕</button>
            <button class="minus-btn red" onclick="completeTasks(${i},2)">➖</button>
        </div>
    </div>
    `
    tasklist.appendChild(li);
    });
   

}

// تابع ویرایش تسک
window.editTasks= (i)=>{
    editIndex = i;
    const t= taskManeger.get()[i];
    modalTitle.textContent="ویرایش تسک";
    titleInput.value= t.title;
    textInput.value= t.text;
    modal.showModal();

}
// تابع + و -
const completeTasks=(i , bool) =>{
    console.log(i);

    taskManeger.complete(i , bool);
    render();
}





