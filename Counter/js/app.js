const items = document.querySelectorAll(".countdown-item > h4");
const countdownItem = document.querySelector(".countdown");

//назначить дату отсчета
let countdownDate = new Date(2025, 9, 6, 16, 23, 0).getTime();

function getCurrentTime() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const oneDay = 24 * 60 * 60 * 1000;
    const oneHour = 60 * 60 * 1000;
    const oneMinute = 60 * 1000;

    let days = Math.floor(distance / oneDay);
    let hours = Math.floor((distance % oneDay) / oneHour);
    let minutes = Math.floor((distance % oneHour) / oneMinute);
    let seconds = Math.floor((distance % oneMinute) / 1000);

    const values = [days, hours, minutes, seconds];
    console.log(values);

    items.forEach(function(item, index) {
        item.textContent = values[index];
    });

    if(distance < 0) {
        clearInterval(countdown);
        countdownItem.innerHTML = "<h4 class='expired'>Idiot, you are late!</h4>";
    }
}

let countdown = setInterval(getCurrentTime, 1000);
getCurrentTime();