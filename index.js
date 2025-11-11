// criamos variáveis para armazenar o valor que digitarmos no formulário
let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let Login = document.querySelector("#login")

// banco de dados fake
let emailBanco = "MeriaIsabel25@gamil.com"
let senhaBanco = "girassol"
Login.addEventListener("click",(e)=>{
    e.preventDefault();

    if(email.value === emailBanco && senha.value === senhaBanco)
    {
        alert("acesso permitido")

    }else{
        console.log(email.value,senha)
        alert("acesso negado")
    }
})
    










