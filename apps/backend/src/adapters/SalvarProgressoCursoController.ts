import { Express } from "express"
import { Curso, ProgressoCurso, SalvarProgressoCurso } from "core"
import Erros from "../utils/Erros"

export default class SalvarProgressoCursoController {
    constructor(
        readonly servidor: Express,
        readonly casosDeUso: SalvarProgressoCurso,
        ...middleware: any[]
    ) {
        servidor.post("/progressos", ...middleware, async (req, res) => {
            try {
                const progresso = await casosDeUso.executar(
                    new ProgressoCurso({
                        ...req.body,
                        aulas: req.body.aulas.map((aula: any) => {
                            return { ...aula, duracao: +aula.duracao }
                        }),
                    }),
                    (req as any).usuario,
                )
                res.json(progresso)
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
