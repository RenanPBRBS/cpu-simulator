const express = require("express");
const cors = require("cors");

const Memory = require("./src/memory");
const CPU = require("./src/cpu");
const Stack = require("./src/stack");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/execute", (req, res) => {

    const { code } = req.body;

    const memory = new Memory();
    const stack = new Stack();

    const cpu = new CPU(memory, stack);

    const program = code.split("\n");

    const labels = {};

    program.forEach((line, index) => {

        const trimmed = line.trim();

        if (trimmed.endsWith(":")) {

            labels[
                trimmed.replace(":", "")
            ] = index;
        }
    });

    let pointer = 0;

    const output = [];

    const originalLog = console.log;

    console.log = (...args) => {
        output.push(args.join(" "));
    };

    while (pointer < program.length) {

        const result = cpu.execute(
            program[pointer],
            pointer
        );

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

    console.log = originalLog;

    res.json({
        registers: memory.registers,
        memory: memory.ram.slice(0, 16),
        stack: stack.items,
        output
    });
});

app.listen(3000, () => {
    console.log("CPU API running on port 3000");
});