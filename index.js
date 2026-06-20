// function greet(name ){
//     console.log("welcome " + name)
// }
// greet("abhi")
// greet("jay")
// greet("ajay")
// (() =>{
//     console.log("welcome")

// })
// let greet = (() =>{

// console.log("welcome")
// })
// console.log("A")
// setTimeout(() => {


//     console.log("b")


// }, 2000)
// console.log("c")
// function greet() {
//     console.log("welcome")
// }
// function abc(callback) {
//     callback()
// }
// abc(greet)
function foodprepard() {
    console.log("Food is ready")

}
function ispreparing(callback) {
    console.log("Food is being prepared....")
    setTimeout(callback, 3000)
}
ispreparing(foodprepard)