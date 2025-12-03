function enviarWhatsApp() {
    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let msg = document.getElementById("mensagem").value;

    let texto =
        "Olá! Gostaria de saber mais sobre filmes e séries.\n" +
        "Meu nome é: " + nome + "\n" +
        "Mensagem: " + msg;

    let url = "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto);

    window.open(url, "_blank");
}