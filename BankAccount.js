class BankAccount {
  #balance = 0

  get balance() {
    return this.#balance
  }
  balanceSetter(balance){
    this.#balance = balance
  }
  constructor(name, balance){
    this.name = name
    this.balanceSetter(balance)
    console.log(`Account with name ${this.name} and balance ${this.balance}$ created.`)
  }
  deposit(balance){
    this.balanceSetter(this.balance + balance)
    console.log(`${balance}$ deposited. Balance is ${this.balance}$.`)

  }
  withdraw(balance){
    if (this.balance >= balance){
      this.balanceSetter(this.balance - balance)
      console.log(`${balance}$ withdrawn, current balance ${this.balance}$.`)
    }
    else{
      console.error("Insufficient funds.")
      
    }
  }
  checkBalance(){
    console.log(`${this.balance}$ in account ${this.name}.`)
  }
}

class SavingsAccount extends BankAccount{
  
  constructor(name, balance, interestRate){
  super(name, balance)
  
  this.interestRate = interestRate 
  }
  addInterest(){
    this.balanceSetter(this.balance + (this.balance * this.interestRate))

  }

}

