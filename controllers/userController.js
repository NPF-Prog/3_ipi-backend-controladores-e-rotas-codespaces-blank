import User from "../models/User.js";

const createUser = async (req, res) => {
    const { nome, email } = req.body

    if (!nome) {
        res.status(400).json({
            error: 'Nome é obrigatório'
        })
    }

    const novoUsuario = await User.create({
        nome,
        email
    })

    console.log(novoUsuario)
    res.status(200).json({
        mensagem: 'Usuário criado com sucesso',
        usuario: novoUsuario
    })
}

const getUsers = async (req, res) => {
    const usuarios = await User.findAll()

    return res.json(usuarios)
}

export { createUser, getUsers }