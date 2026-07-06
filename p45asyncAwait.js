
function ordre(flaver) {
    return new Promise((resolve, reject) => {

        if (flaver == "cheese") {
            setTimeout(() => {
                resolve("Your Order Placed Successfully")
            }, 2000);

            setTimeout(() => {
                reject("Sorry Not Avaliable")
            }, 2000);
        }
    })
}

async function placeOrder() {
    try {
        console.log("Welcome Dominous Pizza Shop");
        let cheese = "cheese"
        let waiter = await ordre(cheese)
        console.log(waiter);
        console.log("Thanks Visite again");
    }
    catch (err) {
        console.log(err.message);
    }
}

placeOrder()