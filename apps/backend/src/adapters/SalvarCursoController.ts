import { Express } from "express"
import { Curso, SalvarCurso } from "core"
import Erros from "../utils/Erros"

export default class SalvarCursoController {
    constructor(
        readonly servidor: Express,
        readonly casosDeUso: SalvarCurso,
        ...middleware: any[]
    ) {
        servidor.post("/cursos", ...middleware, async (req, res) => {
            try {
                const curso = await casosDeUso.executar(
                    new Curso({
                        ...req.body,
                        preco: +req.body.preco,
                    }),
                    (req as any).usuario,
                )
                res.json(curso)
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
