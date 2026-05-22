class Memory {

    constructor(size = 256) {

        this.ram = new Array(size).fill(0);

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

    write(address, value) {
        this.ram[address] = value;
    }

    read(address) {
        return this.ram[address];
    }

    showRegisters() {
        console.log(this.registers);
    }

    showMemory() {
        console.log(this.ram.slice(0, 16));
    }
}

module.exports = Memory;