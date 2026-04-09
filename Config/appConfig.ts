import { Dialect } from "sequelize"

const pe = process.env

export const appConfig = {
    database: {
        username: pe.DB_USERNAME ?? "postgres",
        password: pe.DB_PASSWORD ?? "120506",
        host: pe.DB_HOST ?? "localhost",
        database: pe.DB_NAME ?? "quiz_pbp",
        port: parseInt(pe.DB_PORT ?? "5432"),   
        dialect: (pe.DB_DIALECT ?? "postgres") as Dialect
    },
    server: {
        port: parseInt(pe.SERVER_PORT ?? "3000")
    }
}