
function checkAge(age) {

    if (age < 0) {
        throw new Error("age must be positive");
    }

    else {
        console.log(`user age is ----> ${age}`);
    }

}

try {
    checkAge(10)
}
catch (err) {
    console.log(err.message);

}