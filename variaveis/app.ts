interface Pessoa {
    nome: string,
    idade: number,
    profissao?: string
}

const pessoa: Pessoa = {
    nome: 'Pedro',
    idade: 20
}

const outraPessoa: Pessoa = {
    nome: 'Maria',
    idade: 25,
    profissao: 'Desenvolvedor'
}

const arrayPesoa: Array<Pessoa> = [
    pessoa,
    outraPessoa
]

const arrayNum: number[] = [
    1, 2, 3
]

const arrayString: Array<string> = [
    '1', '2', '3'
]