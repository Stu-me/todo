const inputBox = document.querySelector('#input-box');
const listContainer = document.querySelector('#list-container');
const button = document.querySelector('#btn');

button.addEventListener('click',()=>{
    addTask()
})
function addTask(){
    if(inputBox.value ===''){
        alert('You must write something to store');
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
        
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener('click',(e)=>{
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData();
        // we save here kiu ki crossed bhi toh store krna se
    }
    else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
},false);
function saveData(){
    localStorage.setItem('data',listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();