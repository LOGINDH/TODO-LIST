
var addbut=document.getElementById("add")
var closebt=document.getElementById("closee")
var popupoverlay=document.querySelector(".popup-overlay")
var popupmsg=document.querySelector(".popupmsg")
var button=document.querySelector(".symbol")
function dispopup(){
    popupoverlay.style.display="block"
    popupmsg.style.display="block"
}

closebt.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupmsg.style.display="none"

    
    
})


var titlebox=document.getElementById("title")
var authorbox=document.getElementById("author")
var descriptionbox=document.getElementById("description")
var maincontainer=document.querySelector(".container1")
addbut.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","container2")
    div.innerHTML=`<h2>${titlebox.value}</h2>
             <h3>${authorbox.value}</h3>
             <p>${descriptionbox.value}</p>
             <button onclick="deletebook(event)">DELETE</button>`
    maincontainer.append(div)
    popupoverlay.style.display="none"
    popupmsg.style.display="none"
})

function deletebook(event){
    event.target.parentElement.remove()
    

}
