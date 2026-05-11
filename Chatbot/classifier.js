function classifyIssue(issue) {

    issue = issue.toLowerCase();

    if (
        issue.includes("login") ||
        issue.includes("password")
    ) {
        return "Login Issue";
    }

    if (
        issue.includes("payment")
    ) {
        return "Payment Issue";
    }

    if (
        issue.includes("freeze") ||
        issue.includes("compiler") ||
        issue.includes("error")
    ) {
        return "Technical Issue";
    }

    return "Unknown Issue";
}

module.exports = classifyIssue;