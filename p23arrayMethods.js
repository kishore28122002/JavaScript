let colors = ["red", "blue", "green", "yellow"]
let product = [{ id: 1, pName: "mobile", price: 20000 }, { id: 2, pName: "laptop", price: 40000 }, { id: 3, pName: "computer", price: 80000 }]



//push()
console.log("Push()  Method");
console.log("Push -----> 6");
colors.push("orange");
console.log(colors);
console.log("----------------------------------------------------");


//pop()
console.log("pop() Method");
console.log(` pop() Remove Last Element ----> ${colors.pop()}`);
console.log(colors);
console.log("----------------------------------------------------");


//Unshift()
console.log("UnShift() Method");
console.log("UnShift -----> 1");
colors.unshift("pink");
console.log(colors);
console.log("----------------------------------------------------");


//shift()
console.log("Shift() Method");
console.log(` pop() Remove first Element ----> ${colors.shift()}`);
console.log(colors);
console.log("----------------------------------------------------");


//incldues()
console.log("incldues() Method");
if (colors.includes("blue")) {
    console.log("Check Color blue");
    console.log("color Found");
}
console.log(colors);
console.log("----------------------------------------------------");


//indexOf()
console.log("IndexOf() Method");
console.log(`IndexOf(blue) Element is ------> ${colors.indexOf("blue")}`);
console.log("----------------------------------------------------");


//Concate()
console.log("Concate Method");
let num1 = [1, 2, 3, 4, 5]
let num2 = [6, 7, 8, 9, 10]
console.log(num1.concat(num2));
console.log("----------------------------------------------------");


//map()
console.log("map() Method");
product.map((item) => {
    console.log(`product id -----> ${item.id}`);
    console.log(`product Name -----> ${item.pName}`);
    console.log(`product Price -----> ${item.price}`);
})

// //filter()
// log("filter() Method")
// let filtervalue = product.filter((item) => { (item.price > 20000) })
// console.log(filtervalue);
