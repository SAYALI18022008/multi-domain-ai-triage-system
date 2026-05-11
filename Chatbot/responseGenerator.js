function generateResponse(category) {

    const responses = {

        "Login Issue": [
            "1. Reset your password",
            "2. Clear browser cache",
            "3. Try logging in again"
        ],

        "Technical Issue": [
            "1. Refresh the page",
            "2. Restart browser",
            "3. Disable browser extensions"
        ],

        "Payment Issue": [
            "Payment issues require customer support assistance."
        ],

        "Unknown Issue": [
            "We could not identify the issue properly."
        ]
    };

    return responses[category];
}

module.exports = generateResponse;