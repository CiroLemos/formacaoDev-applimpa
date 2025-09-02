import { ObterCursosPublicados } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"

test("Deve executar ObterCursosPublicados", async () => {
    const casoDeUso = new ObterCursosPublicados(
        new RepositorioCursoMock([
            CursoBuilder.criar().agora(),
            CursoBuilder.criar().agora(),
            CursoBuilder.criar().agora(),
        ]),
    )
    const resposta = await casoDeUso.executar({ numero: 1, tamanho: 10 })
    expect(resposta.dados).toHaveLength(3)
    expect(resposta.pagina.numero).toBe(1)
    expect(resposta.qtdePaginas).toBe(1)
})
