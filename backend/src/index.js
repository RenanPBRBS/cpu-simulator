const fs = require("fs");

const Memory = require("./memory");
const CPU = require("./cpu");
const Stack = require("./stack");

const memory = new Memory();
const stack = new Stack();

const cpu = new CPU(memory, stack);

const program = fs
    .readFileSync("programs/test.cpu", "utf-8")
    .split("\n");

const labels = {};

program.forEach((line, index) => {

    const trimmed = line.trim();

    if (trimmed.endsWith(":")) {

        const label = trimmed.replace(":", "");

        labels[label] = index;
    }
});

let pointer = 0;

while (pointer < program.length) {

    const line = program[pointer];

    console.log(`EXECUTANDO -> ${line}`);

    const result = cpu.execute(line, pointer);

    if (result) {

        if (result.jumpTo !== undefined) {

            pointer = labels[result.jumpTo];

            continue;
        }

        if (result.returnTo !== undefined) {

            pointer = result.returnTo;

            continue;
        }
    }

    pointer++;
}

console.log("\nREGISTRADORES:");
memory.showRegisters();

console.log("\nMEMÓRIA:");
memory.showMemory();

console.log("\nSTACK:");
stack.show();