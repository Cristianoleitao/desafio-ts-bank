import { DioAccount } from './DioAccount'

/** Conta promocional: cada depósito credita o valor informado + 10. */
export class BonusAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  override deposit(amount: number): void {
    super.deposit(amount + 10)
  }
}
