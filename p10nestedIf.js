
// Nested If Condition

let age = 23;

let nationality = "indian"

let voterId = true

if (age >= 18) {
    if (nationality == "indian") {
        if (voterId) {
            console.log("Eligible For Vote");
        }
        else {
            console.log("Voter Id Is Not Valid So Not Eligible For Vote");
        }
    }
    else {
        console.log(" Nationality Is Not  Valid So Not Eligible For Vote");

    }
}
else {
    console.log("Age Is Not Valid So Not Eligible For Vote");

}