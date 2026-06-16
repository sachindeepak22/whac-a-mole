let main = document.querySelector("main")
let btn = document.querySelector("button")
let box = document.querySelector(".box")
let timer = document.querySelector("#timer")
let score = document.querySelector("#score")
let overlay = document.querySelector("#overlay")
let restartBtn = document.querySelector("#restart")
let homeBtn = document.querySelector("#home")

let time = 0
let interval
let scoreValue = 0


function boxBackground() {
    let r = Math.random() * 255
    let g = Math.random() * 255
    let b = Math.random() * 255
    return `rgb(${r}, ${g}, ${b})`
}

function randomBox() {
    interval = setInterval(() => {
        box.style.backgroundColor = boxBackground()
        time += 1
        let minH = main.clientHeight - box.offsetHeight
        let minW = main.clientWidth - box.offsetWidth
        console.log(`Main Height: ${main.clientHeight} & Width: ${main.clientWidth}`)
        console.log(`Box Height: ${box.offsetHeight} & Width: ${box.offsetWidth}`)

        timer.textContent = time
        let topRandom = Math.random() * minH
        let leftRandom = Math.random() * minW

        box.style.top = `${topRandom}px`
        box.style.left = `${leftRandom}px`
    }, 1000);
}

function gameOver() {
    setTimeout(() => {
        clearInterval(interval)
        overlay.style.display = "flex"
        btn.style.display = "none"
    }, 10000);
}

btn.addEventListener("click", () => {
    randomBox()

    gameOver()
})

restartBtn.addEventListener("click", () => {
    randomBox()
    time = 0
    overlay.style.display = "none"
    gameOver
})

homeBtn.addEventListener("click", () => {
    window.location.href = "index.html"
})

box.addEventListener("click", () => {
    scoreValue += 1
    score.textContent = scoreValue
})