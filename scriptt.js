const imagen = document.getElementById("imagen");
const boton = document.getElementById("refrescar")

boton.addEventListener("click", () =>{
    obtenerDatos()
})

async function obtenerDatos() {
    const api = await fetch('https://dog.ceo/api/breeds/image/random');
    const datos = await api.json();
    console.log(datos);
    imagen.src = datos.message;

}
obtenerDatos()