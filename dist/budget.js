class Transaction {
    constructor(i, a, t, c, d) {
        this.id = i;
        this.amount = a;
        this.type = t;
        this.category = c;
        this.date = d;
    }
}
class BudgetTracker {
    constructor(transactions = []) {
        this.transactions = transactions;
    }
    addTransaction(transaction) {
        this.transactions.push(transaction);
    }
    deleteTransaction(id) {
        const newTransactions = this.transactions.filter(i => i.id !== id);
        this.transactions = newTransactions;
    }
    getBalance() {
        return this.transactions.reduce((acc, t) => {
            return t.type === 'income' ? acc + t.amount : acc - t.amount;
        }, 0);
    }
    getSummary() {
        const income = this.transactions.filter(i => i.type === "income").
            reduce((acc, t) => acc + t.amount, 0);
        const expense = this.transactions.filter(i => i.type === "expense").
            reduce((acc, t) => acc + t.amount, 0);
        const balance = income - expense;
        return { balance, income, expense };
    }
    format(transaction) {
        const container = document.querySelector(".transactions");
        const list = document.createElement("li");
        list.className = `transaction ${transaction.type}`;
        list.innerHTML = `
            <span class="id">ID: ${transaction.id}</span>
            <span class="amount">Amount: ${transaction.type === "income" ? "+" : "-"}$${transaction.amount}</span>
            <span class="category">Category:  ${transaction.category}</span>
            <span class="date">Date: ${new Date(transaction.date).toLocaleDateString()}</span>
        `;
        container.append(list);
    }
    updateSummary() {
        const summary = this.getSummary();
        const incomeCard = document.querySelector(".card.income");
        const expensesCard = document.querySelector(".card.expense");
        const balanceCard = document.querySelector(".card.balance");
        incomeCard.textContent = `Income: $${summary.income}`;
        expensesCard.textContent = `Expenses: $${summary.expense}`;
        balanceCard.textContent = `Balance: $${summary.balance}`;
    }
}
const form = document.querySelector(".new-item-form");
const options = document.querySelector("#type");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const tracker = new BudgetTracker();
form.addEventListener("submit", e => {
    e.preventDefault();
    const id = Math.floor(Math.random() * 1000);
    const newTransaction = new Transaction(id, Number(amount.value), options.value, category.value, Date.now());
    tracker.addTransaction(newTransaction);
    tracker.format(newTransaction);
    tracker.updateSummary();
    amount.value = "";
    category.value = "";
});
export {};
//# sourceMappingURL=budget.js.map