let start = document.querySelector("#start")
let stop = document.querySelector("#stop")
let reset = document.querySelector("#reset")
let min = document.querySelector(".min")
let sec = document.querySelector(".sec")
let ms = document.querySelector(".ms")
let timer
let s
let running = false
let minute = prompt("Indrodu minute:")
let secunde = prompt("Indrodu secunde:")
min.innerHTML = minute
sec.innerHTML = secunde


start.addEventListener("click", () => {
    if(running){
        return
    }

    if(min.innerHTML ){
        s = min.innerHTML * 60 + sec.innerHTML
    }
    else{
        s = sec.innerHTML
    }
    timer = setInterval(() =>{

        if(sec.innerHTML < 10){
            sec.innerHTML = "0" + Number(sec.innerHTML)
        }
        if(min.innerHTML < 10){
            min.innerHTML = "0" + Number(min.innerHTML)
        }
        if(ms.innerHTML < 1){
            sec.innerHTML--
            ms.innerHTML = 99
        }
        if(sec.innerHTML < 1){
            min.innerHTML--
            sec.innerHTML = 59
        }
        if(min.innerHTML < 0){
            clearInterval(timer)
            min.innerHTML = "00"
            sec.innerHTML = "00"
            ms.innerHTML = "00"
        }
        ms.innerHTML--

        if(ms.innerHTML < 10){
            ms.innerHTML = "0" + Number(ms.innerHTML)
        }
        else{
            ms.innerHTML = Number(ms.innerHTML)
        }
    }, 10)
    setTimeout(() => {
        clearInterval(timer)
    }, s * 1000);
    running = true
})
stop.addEventListener("click", () => {
    clearInterval(timer)
    running = false
})
reset.addEventListener("click", () => {
    minute = prompt("Indrodu minute:")
    secunde = prompt("Indrodu secunde:")
    min.innerHTML = minute
    sec.innerHTML = secunde
    clearInterval(timer)
    running = false
    ms.innerHTML = "00"
})