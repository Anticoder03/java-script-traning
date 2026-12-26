var container = document.getElementById("container");
var main = document.getElementById("main");
var btn = document.getElementById("btn");

// container.addEventListener("click",function(){
//     console.log("Container clicked");
// })

// main.addEventListener("click",function(){
//     console.log("Main clicked");
// })

// btn.addEventListener("click",function(){
//     console.log("Button clicked");
// })


container.addEventListener("click",function(){
    console.log("Container clicked");
},true);

main.addEventListener("click",function(){
    console.log("Main clicked");
},true);

btn.addEventListener("click",function(){
    console.log("btn clicked");
},true);

