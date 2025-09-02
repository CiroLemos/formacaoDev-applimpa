import { Express } from "express"
import { LoginUsuario } from "core"
import Erros from "../utils/Erros"

export default class LoginUsuarioController {
    constructor(
        readonly servidor: Express,
        readonly casoDeUso: LoginUsuario,
    ) {
        servidor.post("/login", async (req, res) => {
            try {
                const { email, senha } = req.body
                const token = await casoDeUso.executar({ email, senha })
                res.status(200).json(token)
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
