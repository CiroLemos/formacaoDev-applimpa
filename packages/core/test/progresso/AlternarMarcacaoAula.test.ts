import { AlternarMarcacaoAula } from "../../src"
import ProgressoCursoBuilder from "../data/ProgressoCursoBuilder"
import UsuarioBuilder from "../data/UsuarioBuilder"
import Teste from "../utils/Teste"

test("Deve executar AlternarMarcacaoAula", async () => {
    const usuario = UsuarioBuilder.criar().agora()
    const progresso = ProgressoCursoBuilder.criar(3).comUsuario(usuario).agora()
    const idAula = progresso.aulas[1].id.valor
    const casoDeUso = new AlternarMarcacaoAula()
    const novoProgresso = await casoDeUso.executar({ progresso, idAula }, usuario)
    expect(novoProgresso.aulas[1].concluido).toBe(!progresso.aulas[1].concluido)
})

test("Deve lançar erro de permissão negada", async () => {
    const usuarioProgresso = UsuarioBuilder.criar().agora()
    const usuario = UsuarioBuilder.criar().agora()
    const progresso = ProgressoCursoBuilder.criar(3).comUsuario(usuarioProgresso).agora()
    const idAula = progresso.aulas[1].id.valor
    const casoDeUso = new AlternarMarcacaoAula()

    await Teste.comErroSinc(() => casoDeUso.executar({ progresso, idAula }, usuario), {
        codigo: "USUARIO_SEM_PERMISSAO",
    })
})
