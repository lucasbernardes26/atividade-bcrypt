const express = require('express')
const cors  = require('cors')
const db = require('./db')
const bcrypt = require('bcryptjs')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 3000;

function criptografarSenha(senha){
    const saltRounds = 10;
    return bcrypt.hash(senha, saltRounds);
}

app.post('/registro', async (req,res) =>{
    try {
        const data = req.body
        const senhaCriptografada = await criptografarSenha(data.senha);
        const sql = 'INSERT INTO usuario (login, senha) VALUES (?, ?)';
        
        db.query(sql, [data.login, senhaCriptografada], (e) =>{
            if(!e){
                console.log('Usuario cadastrado com sucesso.')
            } else{
                console.log(`ERRO AO SALVAR NO BANCO: ${e}`)
                return res.status(500).json(e)
            }
        })
    } catch (error) {
        return res.status(500).json({erro: 'Erro ao processar a senha'});
    }

})


app.post('/login', (req, res) => {

    const { login, senha } = req.body

    const sql = "SELECT * FROM usuario WHERE login = ?"

    db.query(sql, [login], async (erro, resultado) => {

        if (erro) return res.status(500).json(erro)

        if (resultado.length === 0) {
            return res.status(401).json({ msg: "Usuário não encontrado" })
        }

        const usuario = resultado[0]

        //  compara hash
        const senhaValida = await bcrypt.compare(senha, usuario.senha)

        if (!senhaValida) {
            return res.status(401).json({ msg: "Senha incorreta" })
        }

        res.json({ msg: "Login com bcrypt OK!" })
    })
})

app.listen(PORT, () =>{

    console.log(`Servidor rodando na porta ${PORT}`)
    console.log(`http://localhost:${PORT}`)
    
})