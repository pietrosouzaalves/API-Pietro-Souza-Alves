function enviar() {

    const dados = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        curso: document.getElementById("curso").value,
    };

    fetch("https://script.google.com/macros/s/AKfycbywAvBrOTyygKa_ywj_z0P0zA_Jql8FjSh_uLQ4jYFeHz8ZquEIs4g7Cc1I56OriVLs/exec", {
        method: "POST",
        body: JSON.stringify(dados),
    })
.then(res=>res.text())
.then(resposta=> {
 alert("dados enviados!");
 console.log(resposta);
        });

    }