import { ObterCursoPorId } from "core"
import { Express } from "express"
import Erros from "../utils/Erros"

export default class ObterCursoPorIdController {
    constructor(
        readonly servidor: Express,
        readonly casoDeUso: ObterCursoPorId,
        ...middleware: any[]
    ) {
        servidor.get("/cursos/:id", ...middleware, async (req, res) => {
            try {
                const curso = await casoDeUso.executar(req.params.id)
                res.json({
                    ...curso?.props,
                    aulas: curso?.aulas?.todas.map?.((aula) => ({
                        ...aula.props,
                        duracaoFormatada: aula.duracao.formatada,
                    })),
                })
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
