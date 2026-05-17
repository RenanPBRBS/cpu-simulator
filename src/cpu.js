const parseInstruction = require("./parser");

class CPU {

    constructor(memory) {

        this.memory = memory;

        this.flags = {
            equal: false
        };
    }

    execute(line) {

        const parsed = parseInstruction(line);

        if (!parsed) return null;

        // Ignora labels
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

            case "JNE":

                if (!this.flags.equal) {
                    return {
                        jumpTo: args[0]
                    };
                }

                break;

            default:
                console.log("Instrução inválida:", instruction);
        }

        return null;
    }
}

module.exports = CPU;