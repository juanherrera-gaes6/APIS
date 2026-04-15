const id = document.getElementById("numeroconsejo");
const consejo = document.getElementById("consejo");
const nuevoConsejo = document.getElementById("nuevo-consejo")

nuevoConsejo.addEventListener("click", () => {
    obtenerData();
});

async function obtenerData() {
    try {
        const api = await fetch('https://api.adviceslip.com/advice');
        if (!api.ok) {
            throw new Error("Error en la respuesta de la API");
        }
        const datos = await api.json();
        id.textContent = `ADVICE #${datos.slip.id}`;
        consejo.textContent = `"${datos.slip.advice}"`;
    } catch (error) {
        alert("No se realizo conexion a la api" + error);
    }
}
obtenerData()