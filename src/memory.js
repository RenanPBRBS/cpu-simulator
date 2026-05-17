class Memory {
    constructor() {
        this.registers = {
            A: 0,
            B: 0,
            C: 0,
            D: 0
        };
    }

    setRegister(register, value) {
        this.registers[register] = value;
    }

    getRegister(register) {
        return this.registers[register];
    }

    showRegisters() {
        console.log(this.registers);
    }
}

module.exports = Memory;