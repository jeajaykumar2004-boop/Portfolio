// let heading = Document.getElementByid("heading");
// console.log(heading);
// // document.getElementByclass("para");
// //document.getElementsByTagName("button");
// let tag = document.getElementsByTagName("p");
// console.log(tag[1]);
// //console.dir(tag);
let paragraph = document.querySelector(".para");
console.log(paragraph);
let button = document.getElementById("btn");
button.addEventListener("click", function () {
    window.open("Prakhar_Resume (1).pdf")
}

)
let project = document.getElementById("pr")
project.addEventListener("click", function () {
    window.open("https://www.jindalpower.com/")
})