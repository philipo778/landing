// contact us section
const sendSms = document.getElementById('sendSms');
const inputName = document.getElementById('inputName');
const message = document.getElementById('message');
const inputEmail = document.getElementById('inputEmail');


sendSms.addEventListener('click', ()=> {
    const error = document.getElementById('error')
    if(inputEmail.value === "" || inputName.value === "" || message === "") {
            error.textContent = "Please fill your credentilas";
            error.style.color = "red"
            error.style.textAlign = "center"
            error.style.fontSize = "16px"
            
        }
})
