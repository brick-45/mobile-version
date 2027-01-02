const form = document.querySelector("registerform");

form.addEventListener("submit", (event)=>{
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if(confirmPassword != password){
        alert("Паролі не співпадають");
        return;
    }

    if(password.length < 8){
        alert("Пароль повинен містити не менше 8 символів!");
        return;
    }

    let mass = [];

    const newUser = {
        name: name,
        email: email,
        password: password,
    }

    mass.push(newUser);

    alert("Реєстрація успішна!");

    form.reset()    
})