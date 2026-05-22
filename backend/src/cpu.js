const parseInstruction = require("./parser");

class CPU {

    constructor(memory, stack) {

        this.memory = memory;
        this.stack = stack;

        this.flags = {
            equal: false
        };
    }

    execute(line, pointer) {

        const parsed = parseInstruction(line);

        if (!parsed) return null;

        if (parsed.type === "LABEL") {
            return null;
        }

        const { instruction, args } = parsed;

        switch (instruction) {

            case "LOAD":

                this.memory.setRegister(
                    args[0],
                    Number(args[1])
                );

                break;

            case "ADD":

                this.memory.setRegister(
                    args[0],
                    this.memory.getRegister(args[0]) +
                    this.memory.getRegister(args[1])
                );

                break;

            case "SUB":

                this.memory.setRegister(
                    args[0],
                    this.memory.getRegister(args[0]) -
                    this.memory.getRegister(args[1])
                );

                break;

            case "MUL":

                this.memory.setRegister(
                    args[0],
                    this.memory.getRegister(args[0]) *
                    this.memory.getRegister(args[1])
                );

                break;

            case "DIV":

                this.memory.setRegister(
                    args[0],
                    Math.floor(
                        this.memory.getRegister(args[0]) /
                        this.memory.getRegister(args[1])
                    )
                );

                break;

            case "STORE":

                this.memory.write(
                    Number(args[1]),
                    this.memory.getRegister(args[0])
                );

                break;

            case "READ":

                this.memory.setRegister(
                    args[0],
                    this.memory.read(Number(args[1]))
                );

                break;

            case "PUSH":

                this.stack.push(
                    this.memory.getRegister(args[0])
                );

                break;

            case "POP":

                this.memory.setRegister(
                    args[0],
                    this.stack.pop()
                );

                break;

            case "CMP":

                this.flags.equal =
                    this.memory.getRegister(args[0]) ===
                    this.memory.getRegister(args[1]);

                break;

            case "PRINT":

                console.log(
                    this.memory.getRegister(args[0])
                );

                break;

            case "JMP":

                return {
                    jumpTo: args[0]
                };

            case "JE":

                if (this.flags.equal) {

                    return {
                        jumpTo: args[0]
                    };
                }

                break;

            case "CALL":

                this.stack.push(pointer + 1);

                return {
                    jumpTo: args[0]
                };

            case "RET":

                return {
                    returnTo: this.stack.pop()
                };

            default:
                console.log("Instrução inválida:", instruction);
        }

        return null;
    }
}

module.exports = CPU;