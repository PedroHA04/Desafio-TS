export abstract class DioAccount {
    name: string
    accountNumber: number
    balance: number

    constructor(name: string, accountNumber: number) {
        this.name = name
        this.accountNumber = accountNumber
        this.balance = 0

    }

    deposit = (): void => {
        console.log('Voce depositou')
    }

    withDraw = (): void => {
        console.log('Voce sacou')
    }

     getBalance = (): void => {
        console.log(this.balance)
    }
}
