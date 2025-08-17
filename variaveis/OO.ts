class User {
    constructor(public name: string, public role: 'admin' | 'student' |'viewe'){}

    greet() {
        const messages = {
            admin: 'Seja bem vindo admin',
            student: 'Você é um estudante',
            viewe: 'Você pode visualizar'
        }
        
        console.log(messages[this.role])
    }
}

const usuario1 = new User('Pedro', 'admin');
const usuario2 = new User('Maria', 'student');
const usuario3 = new User('João', 'viewe');

usuario1.greet();
usuario2.greet();
usuario3.greet();