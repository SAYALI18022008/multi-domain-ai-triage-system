function shouldEscalate(category) {

    const solvableIssues = [
        "Login Issue",
        "Technical Issue"
    ];

    return !solvableIssues.includes(category);
}

module.exports = shouldEscalate;