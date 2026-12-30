
const apiKey = "2f31469cf9c94ea2b96977bfb347f6d3";
const city = "Karachi";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

fetch(url)
  .then(response => response.json())
  .then(data => {  
    console.log(data);
document.getElementById('weather-display').innerHTML = `Temperature: ${data.main.temp-273.15}°C`;
  })
  .catch(error => console.error("Error fetching weather data:", error));
 // chang//


 const greenbtn = document.getElementById('green-btn');
 greenbtn.addEventListener('click',()=>{
  document.getElementById('note').textContent='Natures  paradise awaits you';
  alert('Very beautiful green land');
 })


const brownbtn = document.getElementById('brown-btn');
brownbtn.addEventListener('click', () => {
   alert('what you like green land .'); }); 

  const Islandbtn = document.getElementById('Island-btn');
Islandbtn.addEventListener('click', () => {
document.getElementById('Hero-text').style.backgroundColor = 'pink';
});

document.getElementById('userform').addEventListener('submit', function(event) {
    event.preventDefault();

    const userName = document.getElementById('userName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (userName === '' || email === '' || password === '') {
        alert('Please fill out all fields.');
        return;
    }

    console.log({
        userName: userName,
        email: email,
        password: password
    });

    alert('Form submitted successfully!');
    document.getElementById('userform').reset();
});
