const tipoUser = {
    admin: 'Seja bem vindo admin',
    student: 'Voce é um estudante',
    viewer: 'Voce pode visualizar'
}

function validateUser(user: string) {
    console.log(tipoUser[user as keyof typeof tipoUser]) 
}

const usuario = 'admin'

validateUser(usuario)
validateUser('student')
validateUser('viewer')



// keyof (é uma chave de acesso)
// typeof (especifica qual função ou objeto)