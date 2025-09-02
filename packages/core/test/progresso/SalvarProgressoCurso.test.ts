import { SalvarProgressoCurso } from "../../src"
import ProgressoCursoBuilder from "../data/ProgressoCursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import RepositorioProgressoMock from "../mock/RepositorioProgressoMock"
import Teste from "../utils/Teste"

test("Deve lançar erro ao tentar salvar progresso com usuário incompatível", async () => {
    const usuario = UsuarioBuilder.criar().admin().agora()
    const progresso = ProgressoCursoBuilder.criar().agora()
    const casoDeUso = new SalvarProgressoCurso(new RepositorioProgressoMock())
    Teste.comErroSinc(() => casoDeUso.executar(progresso, usuario), {
        codigo: "USUARIO_SEM_PERMISSAO",
    })
})

test("Deve salvar progresso", async () => {
    const usuario = UsuarioBuilder.criar().admin().agora()
    const progresso = ProgressoCursoBuilder.criar().comUsuario(usuario).agora()
    const casoDeUso = new SalvarProgressoCurso(new RepositorioProgressoMock())
    const novoCurso = await casoDeUso.executar(progresso, usuario)
    expect(novoCurso).toBeDefined()
})
