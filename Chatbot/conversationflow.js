function followUp() {

    const messages = [
        "What else can I help you with?",
        "Do you need help with anything else?",
        "Can I assist you with another issue?"
    ];

    const randomIndex =
        Math.floor(Math.random() * messages.length);

    return messages[randomIndex];
}

module.exports = followUp;