const fs = require("fs");

function saveUserHistory(email, ticket) {

    const filePath =
        `./history/userHistory/${email}.json`;

    let history = [];

    if (fs.existsSync(filePath)) {

        history = JSON.parse(
            fs.readFileSync(filePath)
        );
    }

    history.push(ticket);

    fs.writeFileSync(
        filePath,
        JSON.stringify(history, null, 2)
    );
}

module.exports = saveUserHistory;