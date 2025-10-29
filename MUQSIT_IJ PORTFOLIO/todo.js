function clearInput(){
  document.querySelector('input').value = ''
}
function addTodoTable() {
  document.querySelector('#tododiv').classList.toggle('tododi')
  document.querySelector('input').classList.toggle('inputidcs')
  document.querySelector('span').classList.toggle('clearbtn2')
  document.querySelector('header').classList.toggle('todomsg')
  document.querySelector('.addbtn').classList.toggle('addbtn2')
  document.querySelector('h1').classList.toggle('titleh1')
  document.querySelector('h2').classList.toggle('nonh2')
  let items = `<div>Close List></div>`
  let items1 = `<div>Check List></div>`
  
  if(document.querySelector('#tododiv').classList ==('tododi')){
    document.querySelector('h3').innerHTML = items
  }
  else{
    document.querySelector('h3').innerHTML = items1
  }
  
  
}

const todoList = [];
renderTodoList();
 function renderTodoList(){
let todoListHTML = '';
 for (let i = 0; i < todoList.length; i++){
  const todo = todoList[i];
  const html = `
  <div id="todoelement">${todo}</div>
  <button id="deletebtn" onclick="todoList.splice(${i},1); renderTodoList();">Delete</button>
  `;
  todoListHTML += html;
 }
 console.log(todoListHTML);
 document.querySelector('header').innerHTML = todoListHTML;
}

 function addTodoList(){
  const inputElement = document.querySelector('input');
const name = inputElement.value;

  document.querySelector('input').value = ''
   if(name === ''){
    console.log('hfhh')
    alert('make a todo-list')
   }
   else {
    todoList.push(name);
  console.log(todoList);
  renderTodoList();
}          
 }           
 document.body.addEventListener('keydown', (event)=> {
  if (event.key ==='Enter'){
    addTodoList();
  }
 })