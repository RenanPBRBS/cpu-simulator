# CPU Simulator JS

A virtual CPU simulator built with Node.js and React to demonstrate low-level computer architecture concepts such as:

- Registers
- RAM memory
- Stack
- Instruction execution
- Labels and jumps
- Function calls
- Assembly-like language
- CPU execution flow

This project evolved from a simple terminal CPU emulator into a visual interactive virtual machine.

---

# Preview

## Features

- Virtual CPU
- Register system
- RAM simulation
- Stack simulation
- CALL / RET instructions
- Jump instructions
- Conditional execution
- Assembly-like language
- Visual frontend interface
- Backend API
- Real-time execution output

---

# Technologies

## Backend
- Node.js
- Express.js

## Frontend
- React
- Vite

---

# Architecture

```bash
cpu-simulator/
│
├── backend/
│   ├── src/
│   │   ├── cpu.js
│   │   ├── memory.js
│   │   ├── parser.js
│   │   ├── stack.js
│   │   └── index.js
│   │
│   ├── programs/
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    └── package.json
```

---

# Supported Instructions

## LOAD

```asm
LOAD A 10
```

Loads a value into a register.

---

## ADD

```asm
ADD A B
```

Adds two registers.

---

## SUB

```asm
SUB A B
```

Subtracts values.

---

## MUL

```asm
MUL A B
```

Multiplies values.

---

## DIV

```asm
DIV A B
```

Divides values.

---

## STORE

```asm
STORE A 0
```

Stores a register value into RAM memory.

---

## READ

```asm
READ B 0
```

Reads a RAM value into a register.

---

## PUSH

```asm
PUSH A
```

Pushes a value into the stack.

---

## POP

```asm
POP B
```

Removes a value from the stack.

---

## CMP

```asm
CMP A B
```

Compares two registers.

---

## JMP

```asm
JMP START
```

Performs an unconditional jump.

---

## JE

```asm
JE EQUAL
```

Jumps if equal.

---

## CALL / RET

```asm
CALL FUNC
RET
```

Function call simulation using stack return addresses.

---

# Example Program

```asm
LOAD A 50

STORE A 0

READ B 0

PRINT B

CALL FUNC

PRINT A

JMP END

FUNC:
LOAD A 999
RET

END:
```

---

# Running The Backend

```bash
cd backend
npm install
node server.js
```

---

# Running The Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# Current Features

- CPU registers
- RAM memory
- Stack memory
- Labels
- Jumps
- Conditional execution
- Function calls
- API execution
- Visual interface
- Real-time output

---

# Future Improvements (V5)

- Step-by-step debugger
- Instruction highlighting
- CPU clock cycles
- Pipeline simulation
- Cache simulation
- Visual RAM grid
- Cyberpunk UI
- Execution history
- Instruction timing
- Deploy online

---

# Learning Goals

This project was created to study:

- Computer architecture
- Virtual machines
- Parsing
- Instruction execution
- Memory management
- Stack operations
- CPU flow
- Software engineering concepts

---

# Author

Renan Candim