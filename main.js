const elInput = document.querySelector('.input')
const elBtn1 = document.querySelector('.btn1')
const elBtn2 = document.querySelector('.btn2')
const Boxes = document.querySelector('.boxes')
const elText = document.querySelector('.text')

elBtn1.addEventListener('click', () => {
    let t = elInput.value.trim()
    elInput.value = ""
    elInput.focus()

    if(t === ""){
        elText.textContent = "Mahsulot nomini kiriting"
    } else {
        let mydiv = document.createElement('div')
        mydiv.className = "box"
        mydiv.textContent = t
        mydiv.style.borderLeft = '3px solid dodgerblue'
        let myBtn = document.createElement('button')
        myBtn.className = "cross"
        myBtn.textContent = "X"

        mydiv.append(myBtn)
        Boxes.prepend(mydiv)

        myBtn.addEventListener('click', () => {
            mydiv.remove()
        })
    }
})

elBtn2.addEventListener('click', () => {
    let t = elInput.value.trim()
    elInput.value = ""
    elInput.focus()

    if(t === ""){
        elText.textContent = "Mahsulot nomini kiriting"
    } else {
        let mydiv = document.createElement('div')
        mydiv.className = "box"
        mydiv.textContent = t
        mydiv.style.borderLeft = '3px solid blue'
        let myBtn = document.createElement('button')
        myBtn.className = "cross"
        myBtn.textContent = "X"

        mydiv.append(myBtn)
        Boxes.append(mydiv)

        myBtn.addEventListener('click', () => {
            mydiv.remove()
        })
    }
})