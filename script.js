const vinyls = document.querySelectorAll(".vinyl")
const slot = document.getElementById("recordSlot")

const playBtn = document.getElementById("playBtn")
const pauseBtn = document.getElementById("pauseBtn")

const needle = document.getElementById("needle")

let currentAudio = new Audio()
let currentRecord = null


vinyls.forEach(v => {

v.addEventListener("click", ()=>{

let img = v.querySelector("img")

let audioSrc = v.dataset.audio

if(currentRecord){

document.querySelector(".vinyl-list").appendChild(currentRecord)

}

let clone = img.cloneNode(true)

slot.innerHTML = ""

slot.appendChild(clone)

currentRecord = v

currentAudio.src = audioSrc

})

})

playBtn.onclick = ()=>{

currentAudio.play()

needle.classList.add("play")

slot.querySelector("img").classList.add("spin")

}

pauseBtn.onclick = ()=>{

currentAudio.pause()

needle.classList.remove("play")

slot.querySelector("img").classList.remove("spin")

}