let hour = document.querySelector(".hour")
let min = document.querySelector(".min")
let sec = document.querySelector(".sec")

setInterval(() => {

    let currentDate = new Date()

    let hours = currentDate.getHours()
    let minutes = currentDate.getMinutes()
    let seconds = currentDate.getSeconds()

    hour.innerHTML = hours < 10 ? "0" + hours : hours
    min.innerHTML = minutes < 10 ? "0" + minutes : minutes
    sec.innerHTML = seconds < 10 ? "0" + seconds : seconds
}, 1000);