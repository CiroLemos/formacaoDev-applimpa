import { ExcluirCurso } from "core"
import { Express } from "express"
import Erros from "../utils/Erros"

export default class ExcluirCursoController {
    constructor(
        readonly servidor: Express,
        readonly casoDeUso: ExcluirCurso,
        ...middleware: any[]
    ) {
        servidor.delete("/cursos/:id", ...middleware, async (req, res) => {
            try {
                const curso = await casoDeUso.executar(
                    req.params.id,
                    (req as any).usuario,
                )
                res.json(curso)
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
