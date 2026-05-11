const fs = require("fs");

function showHistory(email) {

    const filePath =
        `./History/userHistory/${email}.json`;

    if (!fs.existsSync(filePath)) {
        console.log("\nNo Previous History Found.\n");
        return;
    }

    const history = JSON.parse(
        fs.readFileSync(filePath)
    );

    console.log("\n========== YOUR HISTORY ==========");

    history.forEach(ticket => {

        console.log(`
Ticket ID : ${ticket.ticketId}
Platform  : ${ticket.platform}
Issue     : ${ticket.issue}
Category  : ${ticket.category}
Status    : ${ticket.status}
Resolved By : ${ticket.resolvedBy}
Timestamp : ${ticket.timestamp}

-----------------------------------
`);
    });
}

module.exports = showHistory;