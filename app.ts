import { BonusAccount } from './class/BonusAccount'
import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount = new PeopleAccount(1, 'Cristiano', 1001)
peopleAccount.deposit(100)
console.log('PeopleAccount saldo após depósito 100:', peopleAccount.getBalance())
peopleAccount.withdraw(30)
console.log('PeopleAccount saldo após saque 30:', peopleAccount.getBalance())

const companyAccount = new CompanyAccount('DIO', 1002)
companyAccount.deposit(50)
console.log('CompanyAccount saldo após depósito 50:', companyAccount.getBalance())
companyAccount.getLoan(200)
console.log('CompanyAccount saldo após empréstimo 200:', companyAccount.getBalance())

const bonusAccount = new BonusAccount('Promo', 1003)
bonusAccount.deposit(100)
console.log('BonusAccount depósito 100 → saldo (100+10):', bonusAccount.getBalance())
