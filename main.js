
document.addEventListener('DOMContentLoaded',()=>{

    const celsiusElement = document.querySelector('.js-celsius-field');
    const fahrenheitElement = document.querySelector('.js-fahrenheit-field');
    const kelvinElement = document.querySelector('.js-kelvin-field');

    celsiusElement.addEventListener('input', () => {
        const celsius = Number(celsiusElement.value);

        const fahrenheit = (celsius * 9/5) + 32;
        const kelvin = celsius + 273.15;

        fahrenheitElement.value = fahrenheit.toFixed(2);
        kelvinElement.value = kelvin.toFixed(2);
    })

})