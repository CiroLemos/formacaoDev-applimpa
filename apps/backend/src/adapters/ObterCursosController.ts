import { CursoDTO } from "adapters"
import { Express } from "express"
import { ObterCursos } from "core"
import Erros from "../utils/Erros"

export default class ObterCursosController {
    constructor(
        readonly servidor: Express,
        readonly casoDeUso: ObterCursos,
        ...middleware: any[]
    ) {
        servidor.get("/cursos/todos", ...middleware, async (req, res) => {
            try {
                const numero = +(req.query.pagina ?? 1)
                const tamanho = 20
                const pagina = await casoDeUso.executar(
                    { tamanho, numero },
                    (req as any).usuario,
                )
                res.json({
                    ...pagina,
                    dados: pagina.dados.map((p) => {
                        return {
                            ...p.props,
                            precoFormatado: p.preco.formatado(),
                            duracaoFormatada: p.duracao.formatada,
                        } as CursoDTO
                    }),
                })
            } catch (e: any) {
                res.status(400).json({ erros: Erros.tratar(e) })
            }
        })
    }
}
