
// Logical Operator


let age = 23;

let voterId = "yes";

//Logical AND

console.log("------------------ Logical AND (&&) ----------------");

if (age >= 18 && voterId == "yes") {
    console.log(`Your Age Is ${age} And You Have The VoterId So Eligible For Voteting`);
}
else {
    console.log(`Your Not Eligibel For Voteting`);

}

console.log("====================================================================================");


//Logical OR

console.log("------------------ Logical OR (||) ----------------");

if (age >= 18 || age <= 50) {
    console.log(`Your Eligible For MLA Candidate In Election`);
}
else {
    console.log(`Your Not Eligible For MLA Candidate In Election`);

}

console.log("====================================================================================");


//Logical Not

console.log("------------------ Logical NOT (!) ----------------");

if (!(age <=18)) {
    console.log(`Your Age Is ${age}  So Eligible For Voteting`);
}
else{
    console.log(`Your Not Eligibel For Voteting`);
}

console.log("====================================================================================");

