function closeDiv() {
    document.querySelector('#popupmsg').classList.add('popupmsgnone');
    
}
function getAnimation(){
    document.querySelector('.form1').classList.add('added')
    document.querySelector('.added').classList.remove('form1')
    }
function getName(){
  let inputElement = document.querySelector('input').value
  if(inputElement === ''){
    alert('Please fill the info')
            }
  else{
    document.querySelector('input').value = ''
            }
}
function getKeyDownElement(event2){
    if(event2.key === 'Enter'){
    getName();
    }
  }
    /*
    function getName() {
        document.querySelector('.popup1').classList.add('popup')
        document.querySelector('.popup').classList.remove('popup1')
        document.querySelector('#startup').classList.add('startupgone')
        const realName = document.querySelector('input');
        const namevalue = realName.value 
        const showName = document.getElementById('named')
        showName.innerHTML = namevalue



    
   function getKeyDownElement(event){
     if(event.key === 'Enter') {
                inputLer = document.querySelector('input')
            inputElement = inputLer.value
            if(inputElement === ''){
                alert('Please fill the info')
            }
            else{
                document.querySelector('.popup1').classList.add('popup')
                document.querySelector('.popup').classList.remove('popup1')
                document.querySelector('#startup').classList.add('startupgone')
                const realName = document.querySelector('input');
                const namevalue = realName.value 
                const showName = document.getElementById('named')
                showName.innerHTML = namevalue
            }
            }
   }




   function getKeyDownElement(event2){
    if(event.key === 'Enter'){
    getName();
    }
   }}
    
   
   
   
function getName() {
    inputLer = document.querySelector('input')
    inputElement = inputLer.value
    if(inputElement === ''){
        alert('Please fill the info')
    }
    else{
        document.querySelector('.popup1').classList.add('popup')
        document.querySelector('.popup').classList.remove('popup1')
        document.querySelector('#startup').classList.add('startupgone')
        const realName = document.querySelector('input');
        const namevalue = realName.value 
        const showName = document.getElementById('named')
        showName.innerHTML = namevalue
    }
}
   
window.onload = function(){
    if(document.querySelector('#prjdiv').scrollLeft > 1400){
        document.querySelector('#move2').classList.add('move2-none')
        console.log('jsjs')
    }
   */

  function moveRight() {
    const prj = document.querySelector('#prjdiv')
    prj.scrollTo({left:1450,behavior:"smooth"})
  }
   function moveLeft() {
    const prj = document.querySelector('#prjdiv')
    prj.scrollTo({left:0,behavior:"smooth"})
  }
  function moveHome(){
    window.scrollTo({top:0,behavior:"smooth"})
  }
  function movePrj(){
    window.scrollTo({top:690,behavior:"smooth"})
  }
  function moveAbt(){
    window.scrollTo({top:1485,behavior:"smooth"})
  }
  function moveSkills(){
    window.scrollTo({top:2150,behavior:"smooth"})
  }
  function moveCtc(){
    window.scrollTo({top:3000,behavior:"smooth"})
  }

      
