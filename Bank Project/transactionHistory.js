// Linked List Node for Transactions
class Transaction {
    constructor(amount, type) {
        this.amount = amount;
        this.type = type;
        this.next = null;
    }
}

// Linked list node for transaction history
class TransactionHistory {
    constructor() {
        this.head = null;
    }

    // Add a transaction
    addTransaction(amount, type) {
        let newNode = new Transaction(amount, type);
        if(this.head === null) {
            this.head = newNode;
        }else {
            let current = this.head;
            while(current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
    }

    // Print transaction details
    printTransactions() {
        let current = this.head;
        let allTransactions = [];

        while(current) {
            allTransactions.push(`${current.type}: ${current.amount}`);
            current = current.next;
        }
        return allTransactions;
    }
}

module.exports = TransactionHistory;