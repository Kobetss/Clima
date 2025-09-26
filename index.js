const apiKey = '45d5a8daee6c406682722943252509'

const locacionInput = document.getElementById('locacion');
const btnBuscart = document.getElementById('btn-buscar');
const temperaturaLabel = document.getElementById('temperatura');
const descripcionLabel = document.getElementById('descripcion');
const iconoClima = document.getElementById('icono-clima');

btnBuscart.addEventListener('click', buscarDatosClima);

function buscarDatosClima() {
    const locacion = locacionInput.value;

    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&lang=es&q=${encodeURIComponent(locacion)}`)
        .then(response => response.json())
        .then(data => {
            const { locacion, current } = data;
            const temperatura = current.temp_c;

            temperaturaLabel.textContent = `${temperatura}°C`;
            descripcionLabel.textContent = current.condition.text;

            const codigoIcono = current.condition.icon;
            const urlIcono = `https:${codigoIcono}`;
            iconoClima.setAttribute('src', urlIcono);
            iconoClima.setAttribute('alt', current.condition.text);
        })
        .catch(error => {
            console.log('Error al obetener datos de clima: ', error);
        });
}