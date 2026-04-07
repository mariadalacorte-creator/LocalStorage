const btn =  document.getElementById("btn");
const final = document.getElementById("final");

btn.addEventListener("click", ()=>{
    const texto = document.getElementById("texto");
    const senha = document.getElementById("senha");

    localStorage.setItem("usuario", texto.value)
    localStorage.setItem("idade", idade.value)  //salvar no navegador

    alert("Salvo com sucesso!");
    texto.value = "";
    senha.value = "";
});