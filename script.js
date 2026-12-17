const mandarMensagemFrom = document.getElementById("mandarMensagemFrom")
const nomeForm = document.getElementById("nomeForm")
const mensagemForm = document.getElementById("mensagemForm")

mandarMensagemFrom.addEventListener('submit', (event) => {
    event.preventDefault()
    window.alert("Mensagem enviada")
    console.log(`${nomeForm.value} diz ${mensagemForm.value}`)
    nomeForm.value = ""
    mensagemForm.value = ""
})