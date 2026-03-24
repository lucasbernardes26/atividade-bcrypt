const mysql = require('mysql2')

const pool = mysql.createConnection({
    host:'localhost',
    user: 'root',
    port: '3303',
    password: 'alunolab',
    database: 'sistema_login'
})

pool.connect((e) =>{
    if(!e){
        console.log("Conexão ao banco de dados feita com sucesso")
    } else{
        console.log(`ERRO: ${e}`)
    }
})

module.exports = pool;