import dotenv from "dotenv"
dotenv.config()

import {
    ExcluirCurso,
    LoginUsuario,
    ObterCursoPorId,
    ObterCursos,
    ObterCursosPublicados,
    ObterProgressoCurso,
    RegistrarUsuario,
    SalvarCurso,
    SalvarProgressoCurso,
} from "core"
import app from "./external/api/config"
import ExcluirCursoController from "./adapters/ExcluirCursoController"
import LoginUsuarioController from "./adapters/LoginUsuarioController"
import ObterCursoPorIdController from "./adapters/ObterCursoPorIdController"
import ObterCursosController from "./adapters/ObterCursosController"
import ObterCursosPublicadosController from "./adapters/ObterCursosPublicadosController"
import ObterProgressoCursoController from "./adapters/ObterProgressoCursoController"
import ProvedorBcrypt from "./external/auth/ProvedorBcrypt"
import ProvedorJWT from "./external/auth/ProvedorJWT"
import RegistrarUsuarioController from "./adapters/RegistrarUsuarioController"
import RepositorioCursoPrismaPg from "./external/db/RepositorioCursoPrismaPg"
import RepositorioProgressoCursoPrismaPg from "./external/db/RepositorioProgressoCursoPrismaPg"
import RepositorioUsuarioPrismaPg from "./external/db/RepositorioUsuarioPrismaPg"
import SalvarCursoController from "./adapters/SalvarCursoController"
import SalvarProgressoCursoController from "./adapters/SalvarProgressoCursoController"
import UsuarioMiddleware from "./adapters/UsuarioMiddleware"

// ------------------------------- Dependências

const provedorCriptografia = new ProvedorBcrypt()
const provedorToken = new ProvedorJWT(process.env.JWT_SECRET!)
const repositorioCurso = new RepositorioCursoPrismaPg()
const repositorioUsuario = new RepositorioUsuarioPrismaPg()
const repositorioProgresso = new RepositorioProgressoCursoPrismaPg()

// ------------------------------- Rotas abertas

const registrarUsuario = new RegistrarUsuario(repositorioUsuario, provedorCriptografia)
new RegistrarUsuarioController(app, registrarUsuario)

const loginUsuario = new LoginUsuario(
    repositorioUsuario,
    provedorCriptografia,
    provedorToken,
)
new LoginUsuarioController(app, loginUsuario)

// ------------------------------- Rotas fechadas

const usuarioMiddleware = UsuarioMiddleware({
    repositorioUsuario,
    provedorToken,
})

const obterCursos = new ObterCursos(repositorioCurso)
new ObterCursosController(app, obterCursos, usuarioMiddleware)

const obterCursosPublicados = new ObterCursosPublicados(repositorioCurso)
new ObterCursosPublicadosController(app, obterCursosPublicados, usuarioMiddleware)

const consultarCursoPorId = new ObterCursoPorId(repositorioCurso)
new ObterCursoPorIdController(app, consultarCursoPorId, usuarioMiddleware)

const excluirCurso = new ExcluirCurso(repositorioCurso)
new ExcluirCursoController(app, excluirCurso, usuarioMiddleware)

const salvarCurso = new SalvarCurso(repositorioCurso)
new SalvarCursoController(app, salvarCurso, usuarioMiddleware)

const obterProgresso = new ObterProgressoCurso(repositorioProgresso, repositorioCurso)
new ObterProgressoCursoController(app, obterProgresso, usuarioMiddleware)

const salvarProgressoCurso = new SalvarProgressoCurso(repositorioProgresso)
new SalvarProgressoCursoController(app, salvarProgressoCurso, usuarioMiddleware)
