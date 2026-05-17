# CPU Simulator JS

A simple CPU simulator built with Node.js to demonstrate basic computer architecture concepts such as registers, instruction execution, parsing, and memory handling.

---

# Features

- Register system (A, B, C, D)
- Instruction parser
- LOAD instruction
- ADD instruction
- PRINT instruction
- Program execution from `.cpu` files

---

# Technologies

- JavaScript
- Node.js

---

# Project Structure

```bash
cpu-simulator/
│
├── programs/
│   └── test.cpu
│
├── src/
│   ├── cpu.js
│   ├── memory.js
│   ├── parser.js
│   └── index.js
│
├── package.json
└── README.md
```

---

# How It Works

Example program:

```txt
LOAD A 10
LOAD B 20
ADD A B
PRINT A
```

Execution result:

```txt
30

REGISTRADORES:
{ A: 30, B: 20, C: 0, D: 0 }
```

---

# Instructions

## LOAD

Loads a value into a register.

```txt
LOAD A 10
```

---

## ADD

Adds two registers and stores the result in the first register.

```txt
ADD A B
```

---

## PRINT

Displays the register value.

```txt
PRINT A
```

---

# Running The Project

Install dependencies:

```bash
npm install
```

Run the simulator:

```bash
node src/index.js
```

---

# Future Improvements

- SUB instruction
- MUL instruction
- DIV instruction
- Memory RAM simulation
- Jump instructions
- Labels and loops
- Step-by-step execution
- Visual interface
- Terminal UI
- Mini assembler language

---

# Author

Renan Gustavo