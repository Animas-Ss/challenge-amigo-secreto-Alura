// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


const amigos = [];
const $ = (selector) => document.querySelector(selector);

const $input = $("#amigo");
const $lista = $("#listaAmigos");
const $ganador = $("#resultado");

const pintarLista = () => {
    $lista.innerHTML = "";
    amigos.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        $lista.appendChild(li);
    })
}

const agregarAmigo = () => {
    if($input.value === "") return alert("El campo esta vacio por favor ingrese un nombre");
    const valorLimpio = $input.value.trim().toLowerCase()
    amigos.push(valorLimpio.charAt(0).toUpperCase() + valorLimpio.slice(1));
    console.log(amigos)
    pintarLista();
}

const sortearAmigo = () => {
    if(amigos.length === 0) return $ganador.innerHTML = "No se cargaron amigos para el sorteo!";

    const indexRandom = Math.floor(Math.random() * amigos.length);
    const resultado = amigos[indexRandom];

    $ganador.innerHTML = `El amigo sorteado es: <strong>${resultado}</strong>`
    
}
