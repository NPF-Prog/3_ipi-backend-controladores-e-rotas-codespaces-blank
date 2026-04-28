const url = 'http://localhost:9002/user'

const usuario = {
    nome: "Shayder dos Santos Soeiro",
    email: "shayder.s.s@gmail.com"
}

const criarUsuario = async () => {

    const resposta = await fetch(url, {
        method: 'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuario)
    })

    const dados = await resposta.json()

    console.log(dados)

}

criarUsuario()
