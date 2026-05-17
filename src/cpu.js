const parseInstruction = require("./parser");

class CPU {
    constructor(memory) {
        this.memory = memory;
    }

    execute(line) {
        const [instruction, arg1, arg2] = parseInstruction(line);

        switch (instruction) {

            case "LOAD":
                this.memory.setRegister(arg1, Number(arg2));
                break;

            case "ADD":
                const result =
                    this.memory.getRegister(arg1) +
                    this.memory.getRegister(arg2);

                this.memory.setRegister(arg1, result);
                break;

            case "PRINT":
                console.log(
                    this.memory.getRegister(arg1)
                );
                break;

            default:
                console.log("Instrução inválida:", instruction);
        }
    }
}

module.exports = CPU;