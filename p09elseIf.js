
// Else-If Condition

let mark1 = 70;

let mark2 = 90;

let average = (mark1 + mark2) / 2

if (average < 75 && average > 45) {
    console.log("B Grade");
}

else if (average < 90 && average > 75) {
    console.log("A Grade");
}

else if (average < 100 && average>90) {
    console.log("O Grade");
}
else {
    console.log("Fail");
}