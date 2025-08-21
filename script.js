const apiKey = '0b069f142172e9262a9f8d14ea7cd546';

function obtenerClima() {
    const ciudad = document.getElementById('ciudad').value;

if (ciudad === "") {
    alert("Por favor, escribe una ciudad.");
    return;
}

const url = `https://api.openweathermap.org/data/2.5/weather?q= ${ciudad}&appid=${apiKey}&units=metric&lang=es`;

fetch(url);
  .then(response => response.json())
  .then(data => {
    const temperatura =data.main.temp;
    const descripcion = data.weather[0].description;
    document.getElementById('resultado').textContent = `Temperatura: ${temperatura}°C, ${descripcion}`;
   })
   .catch(error => {
     console.error('Error: ', error);
     alert('No se pudo obtener el clima. Intenta con otra ciudad.');
   });
   
}
