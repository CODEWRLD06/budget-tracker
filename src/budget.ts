class Transaction {
    readonly id: number;
    amount: number;
    type: string;
    category: string;
    date: number;

    constructor(i: number,a: number,t: string,c: string,d: number){
        this.id = i;
        this.amount = a;
        this.type = t;
        this.category = c;
        this.date = d;
    }
}

class BudgetTracker {

    constructor(private transactions: Transaction[] = []){}

    addTransaction(transaction: Transaction){
        this.transactions.push(transaction)
    }

    deleteTransaction(id: number){
        const newTransactions = this.transactions.filter(i => i.id !== id)
        this.transactions = newTransactions
    }

    getBalance(){
        return this.transactions.reduce((acc, t) => {
            return t.type === 'income' ? acc + t.amount : acc - t.amount;
        }, 0)
    }

    getSummary(){
        const income = this.transactions.filter(i => i.type === "income").
        reduce((acc, t) => acc + t.amount, 0);
        const expense = this.transactions.filter(i => i.type === "expense").
        reduce((acc, t) => acc + t.amount, 0)

        const balance = income - expense
        
        return { balance, income, expense}
    }

    format(transaction: Transaction) {

        const container = document.querySelector(".transactions") as HTMLDivElement;
        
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


    updateSummary(){

        const summary = this.getSummary()
        const incomeCard = document.querySelector(".card.income") as HTMLDivElement
        const expensesCard = document.querySelector(".card.expense") as HTMLDivElement
        const balanceCard = document.querySelector(".card.balance") as HTMLDivElement

        incomeCard.textContent = `Income: $${summary.income}`
        expensesCard.textContent = `Expenses: $${summary.expense}`
        balanceCard.textContent = `Balance: $${summary.balance}`

    }
}


    const form = document.querySelector(".new-item-form") as HTMLFormElement
    const options = document.querySelector("#type") as HTMLSelectElement
    const amount = document.querySelector("#amount") as HTMLInputElement
    const category = document.querySelector("#category") as HTMLInputElement
    const tracker = new BudgetTracker()
    form.addEventListener("submit", e => {
        e.preventDefault();
        const id = Math.floor(Math.random() * 1000)
        const newTransaction = new Transaction(id, Number(amount.value), options.value, category.value, Date.now())
        tracker.addTransaction(newTransaction)
        tracker.format(newTransaction)
        tracker.updateSummary();
        amount.value = "";
        category.value = "";

    })





