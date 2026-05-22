class Stack {

    constructor() {
        this.items = [];
    }

    push(value) {
        this.items.push(value);
    }

    pop() {

        if (this.items.length === 0) {
            throw new Error("Stack vazia");
        }

        return this.items.pop();
    }

    show() {
        console.log(this.items);
    }
}

module.exports = Stack;