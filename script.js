
let input = document.querySelector("input");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click" , ()=>{
        let text = button.innerText;
        if(text == "C") input.value ="";
        else if(text == "=") {
            try{
                input.value = eval(input.value);
            } catch{
                input.value = "Error";
            }

        }
        else input.value =  input.value  + button.innerText;
       
    });
});



