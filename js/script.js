const elDias = document.getElementById("dias");
const elHoras = document.getElementById("horas");

if (elDias && elHoras){
    const dataAbertura = new Date("2027-06-24T16:00:00-03:00").getTime();

    function atualizarContagem(){
        const agora = new Date().getTime();
        const diferenca = dataAbertura - agora;

        if(diferenca <= 0){
            elDias.textContent = "00";
            elHoras.textContent = "00";
            return;
        }

        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24 ));
        const horas = Math.floor((diferenca % (1000 * 60 * 660 * 24)) / (1000 * 60 * 60));

        elDias.textContent = dias;
        elHoras.textContent = String(horas).padStart(2, "0");
    }
    atualizarContagem();
    setInterval(atualizarContagem, 1000);
}
