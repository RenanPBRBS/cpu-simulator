function parseInstruction(line) {

    const cleanedLine = line.trim();

    if (cleanedLine === "") {
        return null;
    }

    // Detecta labels
    if (cleanedLine.endsWith(":")) {
        return {
            type: "LABEL",
            value: cleanedLine.replace(":", "")
        };
    }

    const parts = cleanedLine.split(" ");

    return {
        type: "INSTRUCTION",
        instruction: parts[0],
        args: parts.slice(1)
    };
}

module.exports = parseInstruction;