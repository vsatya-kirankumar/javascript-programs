// import TransactionHistory from "./transactionHistory";
const TransactionHistory = require('./transactionHistory.js');

class BankTreeNode {
  constructor(name, accountNumber, balance) {
    this.accountNumber = accountNumber;
    this.name = name;
    this.balance = balance;
    this.transactions = new TransactionHistory();
    this.children = [];
  }

  addChild(node) {
    this.children.push(node);
  }
}

class Bank {
  constructor() {
    this.root = new BankTreeNode("Bank 1", null, 0);
  }

  searchNode(currentNode, name) {
    if (currentNode.name === name) {
      return currentNode;
    }
    for (let child of currentNode.children) {
      const result = this.searchNode(child, name);
      if (result) return result;
    }
    return null;
  }

  addBranchOrCustomer(parentName, node) {
    const parent = this.searchNode(this.root, parentName);
    parent
      ? parent.addChild(node)
      : console.log("Parent branch of customer not found!");
  }

  //search customer by account number
  searchCustomer(currentNode, accountNumber) {
    if (currentNode.accountNumber === accountNumber) {
      return currentNode;
    }

    for (let child of currentNode.children) {
      const result = this.searchCustomer(child, accountNumber);
      if (result) return result;
    }

    return null;
  }

  // Perform a transaction (deposit or withdrawal)
  performTransaction(accountNumber, amount, type) {
    const customer = this.searchCustomer(this.root, accountNumber);
    if (customer) {
      if (type === "withdrawl" && customer.balance < amount) {
        console.log("Insufficient balance.");
        return;
      }
      customer.balance += type === "deposit" ? amount : -amount;
      customer.transactions.addTransaction(amount, type);
      console.log(`Transaction successful. New balance: $${customer.balance}`);
    } else {
      console.log("Customer not found.");
    }
  }

  // Print all customers and their balances
  printTree(currentNode = this.root, depth = 0) {
    console.log(
      `${" ".repeat(depth * 2)}${currentNode.name} (${
        currentNode.accountNumber || "N/A"
      }) - Balance: $${currentNode.balance}`
    );
    for (let child of currentNode.children) {
      this.printTree(child, depth + 1);
    }
  }
}

const bank = new Bank();
bank.addBranchOrCustomer(
  'Bank 1',
  new BankTreeNode('Branch A', null, 0)
);

// Add customer
bank.addBranchOrCustomer('Branch A', new BankTreeNode('Person1','12345',5000));

// perform transactions
bank.performTransaction('12345',500,'deposit');
bank.performTransaction('12345',1500,'deposit');
bank.performTransaction('12345',2500,'withdrawl');

// print transaction details
bank.printTree();

// Print transaction details of a customer
const customer = bank.searchCustomer(bank.root,'12345');
console.log(`Transaction details of customer: ${customer.name}: `, customer.transactions.printTransactions());