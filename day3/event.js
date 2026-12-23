var p = document.getElementById("pera");
var btn = document.getElementById("btn");
var heading = document.getElementsByClassName("heading")[0];

// btn.addEventListener("click",()=>{
//     p.innerText = "this is a pera";
//     p.style.color = "red";
// });
btn.addEventListener("dblclick",()=>{
    btn.innerText = "double clicked";
});

function changeText(){
    heading.innerText = "heading changed";
}