const fs = require("fs");

function register(email, password) {

    const users = JSON.parse(
        fs.readFileSync("./Authentication/users.json")
    );

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        console.log("User already exists.");
        return false;
    }

    users.push({
        email,
        password
    });

    fs.writeFileSync(
        "./Authentication/users.json",
        JSON.stringify(users, null, 2)
    );

    console.log("\nRegistration Successful!");

    return true;
}

module.exports = register;