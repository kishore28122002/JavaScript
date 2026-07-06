
 function pro(success) {
    return new Promise((resolve, reject) => {
        if (true) {
            resolve("Code Executed Successfully")
        }
        else {
            reject("Code Not Executed")
        }
    })
}

let promi = pro(true)

console.log(promi);
