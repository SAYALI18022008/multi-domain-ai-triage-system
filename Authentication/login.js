const fs = require("fs");

function login(email, password) {

    const users = JSON.parse(
        fs.readFileSync("./Authentication/users.json")
    );

    const user = users.find(
        u => u.email === email && u.password === password
    );

    return user || null;
}

module.exports = login;