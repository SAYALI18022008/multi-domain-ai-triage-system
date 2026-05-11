const prompt = require("prompt-sync")();
const fs = require("fs");
const path = require("path");

const login = require("./Authentication/login");
const register = require("./Authentication/register");

const classifyIssue = require("./Chatbot/classifier");
const shouldEscalate = require("./Chatbot/escalation");
const generateResponse = require("./Chatbot/responseGenerator");
const followUp = require("./Chatbot/conversationFlow");

const saveUserHistory = require("./History/saveUserHistory.js");
const showHistory = require("./History/showHistory.js");

const generateTicketId = require("./Tickets/generateTicketId");
const getTimestamp = require("./Tickets/timestamp");

console.log("******=======******");
console.log(" AI SUPPORT TRIAGE SYSTEM ");
console.log("******=======******");

console.log(`
1. Register
2. Login
3. Exit
`);

const authChoice = prompt("Enter Choice: ");

let email = "";
let password = "";
let user = null;

// ---------------- AUTH ----------------
if (authChoice === "1") {
    email = prompt("Enter Email: ");
    password = prompt("Create Password: ");

    const success = register(email, password);

    if (!success) process.exit();

    user = { email };
} 
else if (authChoice === "2") {
    email = prompt("Enter Email: ");
    password = prompt("Enter Password: ");

    user = login(email, password);

    if (!user) {
        console.log("\nInvalid Credentials");
        process.exit();
    }

    console.log("\nLogin Successful!");
} 
else {
    process.exit();
}

showHistory(email);

// ---------------- SAVE FUNCTION (NEW ARCHITECTURE) ----------------
function saveCompanyTicket(platform, status, ticket) {

    const filePath = path.join(
        __dirname,
        "companyData",
        platform.toLowerCase(),
        `${status}.json`
    );

    // ensure folder exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    let data = [];

    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        data = content ? JSON.parse(content) : [];
    }

    data.push(ticket);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ---------------- MAIN LOOP ----------------
while (true) {

    console.log(`
Choose Platform:
1. HackerRank
2. Visa
3. Claude
`);

    const choice = prompt("Enter Choice: ");

    let platform = "";

    if (choice === "1") platform = "HackerRank";
    else if (choice === "2") platform = "Visa";
    else if (choice === "3") platform = "Claude";
    else {
        console.log("Invalid Choice");
        continue;
    }

    const issue = prompt("\nDescribe your issue: ");

    const category = classifyIssue(issue);
    const escalated = shouldEscalate(category);
    const response = generateResponse(category);

    const ticket = {
        ticketId: generateTicketId(),
        timestamp: getTimestamp(),
        user: email,
        platform,
        issue,
        category,
        status: escalated ? "Escalated" : "Resolved",
        resolvedBy: escalated ? "Customer Care" : "AI"
    };

    console.log("\n========== RESPONSE ==========");

    response.forEach(step => {
        console.log(step);
    });

    if (escalated) {
        console.log("\nIssue escalated to customer support.");
    }

    console.log(`
Status      : ${ticket.status}
Resolved By : ${ticket.resolvedBy}
`);

    // ---------------- SAVE HISTORY ----------------
    saveUserHistory(email, ticket);

    // ---------------- NEW CLEAN STORAGE ----------------
    
const baseStatus = "issues";

// always save in issues.json
saveCompanyTicket(platform, "issues", ticket);

// if escalated → also save separately
if (escalated) {
    saveCompanyTicket(platform, "escalated", ticket);
}

// if NOT escalated → treated as solved
if (!escalated) {
    saveCompanyTicket(platform, "solved", ticket);
}
    // ---------------- FOLLOW UP ----------------
    console.log("\n" + followUp());

    const again = prompt("\nContinue? (yes/no): ");

    if (again.toLowerCase() !== "yes") {
        break;
    }
}

console.log("\nThank you for using the system!");