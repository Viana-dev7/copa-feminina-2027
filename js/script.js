const elDias = document.getElementById("dias");
const elHoras = document.getElementById("horas");
const elMinutos =document.getElementById("minutos");
const elSegundos =document.getElementById("segundos");

if (elDias && elHoras && elMinutos && elSegundos){
    const dataAbertura = new Date("2027-06-24T16:00:00-03:00").getTime();

    function atualizarContagem(){
        const agora = new Date().getTime();
        const diferenca = dataAbertura - agora;

        if(diferenca <= 0){
            elDias.textContent = "00";
            elHoras.textContent = "00";
            elMinutos.textContent = "00";
            elSegundos.textContent = "00";
            return;
        }

        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24 ));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

        elDias.textContent = dias;
        elHoras.textContent = String(horas).padStart(2, "0");
        elMinutos.textContent = String(minutos).padStart(2, "0");
        elSegundos.textContent = String(segundos).padStart(2, "0")
    }
    atualizarContagem();
    setInterval(atualizarContagem, 1000);
}


const formPalpite = document.getElementById("form-palpite");
const msgConfirmacao = document.getElementById("mensagem-confirmacao");

if (formPalpite && msgConfirmacao){
    formPalpite.addEventListener("submit", function (evento){
        evento.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        msgConfirmacao.textContent = `Obrigado, ${nome}! Seu palpite para os jogos do Brasil foi registrado com sucesso.`; formPalpite.reset();
    });
}