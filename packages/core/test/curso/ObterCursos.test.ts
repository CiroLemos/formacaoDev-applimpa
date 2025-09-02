import { ObterCursos } from "../../src"
import CursoBuilder from "../data/CursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import RepositorioCursoMock from "../mock/RepositorioCursoMock"

test("Deve executar ObterCursos como administrador", async () => {
    const usuario = UsuarioBuilder.criar().admin().agora()
    const casoDeUso = new ObterCursos(
        new RepositorioCursoMock([
            CursoBuilder.criar().agora(),
            CursoBuilder.criar().agora(),
            CursoBuilder.criar().agora(),
        ]),
    )
    const resposta = await casoDeUso.executar({ numero: 1, tamanho: 10 }, usuario)
    expect(resposta.dados).toHaveLength(3)
    expect(resposta.pagina.numero).toBe(1)
    expect(resposta.qtdePaginas).toBe(1)
})
