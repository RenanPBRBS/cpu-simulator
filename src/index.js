const fs = require("fs");

const Memory = require("./memory");
const CPU = require("./cpu");

const memory = new Memory();
const cpu = new CPU(memory);

const program = fs
    .readFileSync("programs/test.cpu", "utf-8")
    .split("\n");

// Mapeia labels
const labels = {};

program.forEach((line, index) => {

    const trimmed = line.trim();

    if (trimmed.endsWith(":")) {

        const labelName = trimmed.replace(":", "");

        labels[labelName] = index;
    }
});

let pointer = 0;

while (pointer < program.length) {

    const line = program[pointer];

    const result = cpu.execute(line);

    if (result && result.jumpTo) {

        pointer = labels[result.jumpTo];

        continue;
    }

    pointer++;
}

console.log("\nREGISTRADORES:");
memory.showRegisters();