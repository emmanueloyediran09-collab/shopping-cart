let cart = JSON.parse(localStorage.getItem('item'))|| []

//  


function addItem(){
    let input = document.getElementById('input').value

    if (input.trim() == ''){
        alert('kindly, fill the input')
    }else{
        cart.push(input)
        localStorage.setItem('item', JSON.stringify(cart))
        document.getElementById('input').value=''
        displayitem()
        }
    }




function deleteLast (){

     let checking = confirm('Are you sure you want to delete ?')
    if(checking ==true){
        cart.pop()
        localStorage.setItem('item', JSON.stringify(cart))
       displayitem() 
    }else{
        displayitem()
    }
}

function deleteAll(){
let checks = confirm('Are you sure you want to delete ?')
    if(checks==true){
        cart=[]
       displayitem() 
    }else{
        displayitem()
    }
}

function displayitem (){
   
     document.getElementById('displayArea').innerHTML = ''
        for (let index = 0; index < cart.length; index++) {
            document.getElementById('displayArea').innerHTML += `<p>${[index + 1]} . ${cart[index]}</p> 
             <button onclick="removeItem(${index})" style="color: red;">Delete item </button>` 
}
}

function removeItem(i){
  let check = confirm('Are you sure you want to delete ?')
  if(check == true){
    cart.splice(i,1)
    localStorage.setItem('item', JSON.stringify(cart))
    displayitem()
  }
    else{
        displayitem()
    }
}
