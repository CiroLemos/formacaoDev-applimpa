import { ObterProgressoCurso } from "core"
import { Express } from "express"
import Erros from "../utils/Erros"

export default class ObterProgressoCursoController {
    constructor(
        readonly servidor: Express,
        readonly casoDeUso: ObterProgressoCurso,
        ...middleware: any[]
    ) {
        servidor.get("/progressos/:cursoId", ...middleware, async (req, res) => {
            try {
                const progresso = await casoDeUso.executar(
                    req.params.cursoId,
                    (req as any).usuario,
                )
                res.json(progresso?.props)
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
