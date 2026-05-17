const fs = require("fs");

const Memory = require("./memory");
const CPU = require("./cpu");

const memory = new Memory();
const cpu = new CPU(memory);

const program = fs
    .readFileSync("programs/test.cpu", "utf-8")
    .split("\n");

for (const line of program) {

    if (line.trim() === "") continue;

    cpu.execute(line);
}

console.log("\nREGISTRADORES:");
memory.showRegisters();