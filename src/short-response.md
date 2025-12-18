# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. Composition - This is a composition relationship because a house has a room. The room is a separate component that exists as part of the house, but it is not a type of house.
2. Inheritance - This is an inheritance relationship because a bicycle is a vehicle. The Bicycle class would extend the Vehicle class and inherit its shared properties and behaviors.
3. Composition - This is a composition relationship because a school has multiple teachers. Teachers exist independently of the school and are not a type of school.
4. Inheritance - This is an inheritance relationship because a penguin is a type of bird. A Penguin class would extend a Bird class and reuse common bird-related behavior.
5. Composition - This is a composition relationship because an order has an order item. The order item is a component inside the order, not a specialized type of order.
6. Inheritance - This is an inheritance relationship because a checking account is a type of bank account. A CheckingAccount class would extend the BankAccount class and add additional responsibilities.

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) The purpose of making a property private is to protect an object’s internal state from being accessed or modified directly from outside the class. This enforces encapsulation, ensuring that data can only be changed through controlled methods that maintain valid state and business rules. Private properties prevent accidental misuse, preserve data integrity, and make classes easier to maintain and reason about.

b) In the Library class, the books and checkedOut arrays represent the library’s internal state, so making them private ensures they can only be modified through class methods like addBook, checkoutBook, and returnBook.

If these arrays were public:

-A user could remove or add books directly, bypassing rules.
-Books could be checked out without updating isAvailable.
-The same book could exist in both arrays at once.
-The library could enter an invalid or inconsistent state.

By contrast, the name property is safe to be public because it does not affect the internal logic or invariants of the class. This design choice properly applies encapsulation and protects the system’s integrity.

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: 'deposit', amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: 'withdrawal', amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000;  // Uh oh! Anyone can modify the balance directly
account.transactions = [];   // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:
   - Private properties where appropriate
   - Getter methods to access private data
   - Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) The following properties should be private:

balance — because it represents sensitive financial data that should only be changed through validated actions like deposits and withdrawals

transactions — because it represents historical records that should not be erased or altered directly

Leaving these properties public allows external code to arbitrarily modify balances or erase transaction history, which breaks data integrity and security.

b) Your rewritten class...

```js
class BankAccount {
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  deposit(amount) {
    if (amount <= 0) return false;

    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
    return true;
  }

  withdraw(amount) {
    if (amount <= 0 || amount > this.#balance) return false;

    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
    return true;
  }

  getBalance() {
    return this.#balance;
  }

  getTransactions() {
    return [...this.#transactions];
  }
}
```

c) The original withdraw method allows the balance to become negative because it does not check whether sufficient funds exist before subtracting the amount. This violates a core business rule of a bank account.

In the rewritten version, the method checks:

-That the withdrawal amount is positive
-That the amount does not exceed the current balance

If either condition fails, the withdrawal is rejected. This fix ensures the account can never enter an invalid financial state and reinforces proper encapsulation and validation.