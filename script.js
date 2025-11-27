var popupbox = document.querySelector(".popup-box")
var popupoverlay = document.querySelector(".popup-overlay")
var addpopupbtn = document.getElementById("add-popup")

addpopupbtn.addEventListener("click",function(){
    popupbox.style.display = "block"
    popupoverlay.style.display = "block"
})

var cancelbtn = document.getElementById("del-book")

cancelbtn.addEventListener("click",function(event){
    event.preventDefault()
    popupbox.style.display = "none"
    popupoverlay.style.display = "none"
})

var addcontainer = document.querySelector(".container")
var bookTitle = document.getElementById("book-title-input")
var bookAuthor = document.getElementById("book-author-input")
var shortDes = document.getElementById("short-des-input")
var addbook = document.getElementById("add-book")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `<h2>${bookTitle.value}</h2>
    <h3>${bookAuthor.value}</h3>
    <p>${shortDes.value}</p>
    <button>Delete</button>`
    addcontainer.append(div)
    popupbox.style.display = "none"
    popupoverlay.style.display = "none"

    bookTitle.value = ""
    bookAuthor.value = ""
    shortDes.value = ""
})

document.addEventListener("click", function(e) {
    if (e.target.tagName === "BUTTON" && e.target.textContent === "Delete") {
        e.target.parentElement.remove();   // removes the book div
    }
});