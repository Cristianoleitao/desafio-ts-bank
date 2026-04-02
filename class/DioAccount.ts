export abstract class DioAccount {
  private name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name
    this.accountNumber = accountNumber
  }

  getName(): string {
    return this.name
  }

  getAccountNumber(): number {
    return this.accountNumber
  }

  deposit(amount: number): void {
    if (this.validateStatus()) {
      this.balance += amount
    }
  }

  withdraw(amount: number): void {
    this.validateStatus()
    if (this.balance > amount) {
      this.balance -= amount
    } else {
      throw new Error('Saldo insuficiente ou valor de saque não permitido')
    }
  }

  getBalance(): number {
    return this.balance
  }

  protected validateStatus(): boolean {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
