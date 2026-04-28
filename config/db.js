import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
})

try{
    sequelize.authenticate()
}catch{
    console.log("Erro")
}

export default sequelize;
