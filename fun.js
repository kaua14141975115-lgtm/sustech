
const logar = () => {

    const login = document.querySelector(".email-input").value;
    const senha = document.querySelector(".password-input").value;

    if (login == "teste" && senha == "teste") {
        location.href = "home.html"
    }
    else{
        alert("e mail ou senha incorreta")
    }
}