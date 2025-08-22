let countEle = document.getElementById("count-el")
let incBtn = document.getElementById("increment-btn")
let saveBtn = document.getElementById("save-btn")
let countSaves = document.getElementById("count-saves")

let count = 0
incBtn.addEventListener("click", () =>{
    count +=1
    countEle.innerText = count
})

saveBtn.addEventListener("click", () =>{
    
    countSaves.innerText += ` ${count} -`
    count = 0
    countEle.innerText = count
})