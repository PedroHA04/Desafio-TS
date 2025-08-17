class User {
    name: string = 'Pedro'
    age: number = 20

    constructor(name: string, age: number) {
        this.name = name
        this.age = age
    }

    showName = () => {
        console.log(this.name)
    }
}

class Admin {
    balance: number
    
    constructor(){
        this.balance = 20
    } 

    getValue = () => {
        console.log(this.balance)
    }  
}

const user: User = new User('Henrique', 20)
user.showName()

const otherUser = new User('Ana', 21)
otherUser.showName()

