const btnLogin = document.getElementById("btnLogin");
const btnCriar = document.getElementById("btnCriar");

btnLogin.addEventListener("click", ()=>{
    const nome = document.getElementById ("nome");
    const email = document.getElementById("email");
    const senha2 = document.getElementById ("senha");

    const cadastro = localStorage.getItem("usuario");
    const id = localStorage.getItem("senha");

    if(cadastro === nome.value && id === senha2.value){
        alert ("Cadastrado!");
        window.location.href= "../pages/dashboard.html"
    }else{
        alert ("Tem algo de errado!")
    }
});