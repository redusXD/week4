"use strict";
function fetchFormServer() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ name: 'Alice', age: 30 });
        }, 1000);
    });
}
async function main() {
    const user = await fetchFormServer();
    console.log(user);
}
main();
