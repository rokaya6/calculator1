function display(value){
  document.getElementById("result").value += value;
}

function clearScreen(){
  document.getElementById("result").value = "";
}

function deleteLast(){
  let current = document.getElementById("result").value;
  document.getElementById("result").value = current.slice(0,-1);
}

function calculate(){
  try{
    let expression = document.getElementById("result").value;
    let result = eval(expression);
    document.getElementById("result").value = result;
  }

  catch{
    document.getElementById("result").value = "Error";
  }
}