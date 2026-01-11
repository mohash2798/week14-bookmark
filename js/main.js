var addBtn = document.getElementById("addBtn")
var siteName =document.getElementById("siteName")
var sitUrl =document.getElementById("SiteUrl")
var fixedBox =document.getElementById("fixedBox")
addBtn.addEventListener("click",addSite)
var objList;
if(JSON.parse(localStorage.getItem("objList"))!==null){
objList=JSON.parse(localStorage.getItem("objList"))
displayObj()
}else{
    objList=[]
}
function addSite(){
    var obj={
        siteName:siteName.value,
        sitUrl:sitUrl.value,
        id:crypto.randomUUID()
    }
    if(validte(siteName.id,siteName.value)&&validte(sitUrl.id,sitUrl.value)){
        objList.push(obj)
        console.log(objList);
        localStorage.setItem("objList",JSON.stringify(objList))
        displayObj()
        clearInputs()
    }else{
        fixedBox.classList.replace("d-none","d-flex")
    }
}

function displayObj(){
    var box=""
    objList.forEach(function(value,index){
        box+=`<tr>
        <td>${index+1}</td>
        <td>${value.siteName}</td>
        <td><a class="btn btn-success" href="${value.sitUrl}" target="_blank"><i class="fa-solid fa-eye pe-4"></i>Visit</a></td>
        <td><button class="btn btn-danger" onClick="deleteMark('${value.id}')"><i class="fa-solid fa-trash pe-4"></i>delete</button></td>
        </tr>`
    })
    document.getElementById("objBody").innerHTML=box
}

function deleteMark(id){
    foundedIndex=objList.findIndex(function(item){
        return item.id===id
    })
    objList.splice(foundedIndex,1)
    localStorage.setItem("objList",JSON.stringify(objList))
    displayObj()
}
document.querySelector(".fa-x").addEventListener("click",function(){
    fixedBox.classList.replace("d-flex","d-none")
})
var slectInput=document.querySelectorAll(".select-input")

for(var i=0;i<slectInput.length;i++){
    slectInput[i].addEventListener("input",function(e){
var inputValue=e.target.value
var inputId=e.target.id
validte(inputId,inputValue)
    })
}

function validte(id,value){
    var regex={
    siteName:/^[A-Z][a-z]{3,10}$/,
    SiteUrl:/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/,
    }
    var ele =document.getElementById(id)
    if(regex[id].test(value)==true){
        ele.classList.add("is-Valid")
        ele.classList.remove("is-inValid")
        ele.nextElementSibling.classList.replace("d-block","d-none")
        return true
    }else{
        ele.classList.add("is-inValid")
        ele.classList.remove("is-Valid")
        ele.nextElementSibling.classList.replace("d-none","d-block")
        return false
    }
}

function clearInputs(){
    siteName.value=""
    sitUrl.value=""
    siteName.classList.remove("is-Valid")
    sitUrl.classList.remove("is-Valid")
}