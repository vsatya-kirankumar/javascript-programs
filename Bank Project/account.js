class AccountNumber {
  constructor(number) {
    this.number = number;
    this.next = null;
  }
}

class Account {
  constructor() {
    this.accountNumber = null;
  }

  addAccount(number) {
    let newAccount = new AccountNumber(number);

    if (!this.accountNumber) {
      this.accountNumber = newAccount;
      return;
    }
  }
}

const account = new Account();
console.log(account);
account.addAccount(1234);
console.log(account);
