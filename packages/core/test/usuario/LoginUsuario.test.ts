import { LoginUsuario } from "../../src"
import ProvedorCriptografiaMock from "../mock/ProvedorCriptografiaMock"
import ProvedorTokenMock from "../mock/ProvedorTokenMock"
import RepositorioUsuarioMock from "../mock/RepositorioUsuarioMock"
import Teste from "../utils/Teste"
import UsuarioBuilder from "../data/UsuarioBuilder"

test("Deve lançar exceção de usuário não encontrado", async () => {
    const casoDeUso = new LoginUsuario(
        new RepositorioUsuarioMock(),
        new ProvedorCriptografiaMock(),
        new ProvedorTokenMock(),
    )
    const email = "naoexiste@email.com.br"
    const senha = "123456789"
    await Teste.comErroSinc(() => casoDeUso.executar({ email, senha }), {
        codigo: "USUARIO_NAO_EXISTE",
    })
})

test("Deve lançar exceção de senha errada", async () => {
    const email = "existe@email.com.br"
    const senha = "123456789"
    const casoDeUso = new LoginUsuario(
        new RepositorioUsuarioMock([UsuarioBuilder.criar().comEmail(email).agora()]),
        new ProvedorCriptografiaMock(),
        new ProvedorTokenMock(),
    )
    await Teste.comErroSinc(() => casoDeUso.executar({ email, senha }), {
        codigo: "SENHA_INCORRETA",
    })
})

test("Deve retornar token válido", async () => {
    const email = "existe@email.com.br"
    const senha = "!Senha123"
    const casoDeUso = new LoginUsuario(
        new RepositorioUsuarioMock([UsuarioBuilder.criar().comEmail(email).agora()]),
        new ProvedorCriptografiaMock(),
        new ProvedorTokenMock(),
    )

    const token = await casoDeUso.executar({ email, senha })
    expect(token).toBeDefined()
})
