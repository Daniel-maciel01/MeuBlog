
function validarFormulario(event) {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('mensagem').value;

    
    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos.");
        event.preventDefault(); 
        return false;
    }

    if (!email.includes("@")) {
        alert("Insira um e-mail válido.");
        event.preventDefault();
        return false;
    }

    alert("Obrigado, " + nome + "! Sua mensagem foi enviada.");
}