import {
    PrismaClient,
    ProgressoCurso as ProgressoCursoDB,
    ProgressoAula as ProgressoAulaDB,
} from "@prisma/client"
import { ProgressoAula, ProgressoCurso, RepositorioProgresso } from "core"

export default class RepositorioProgressoCursoPrismaPg implements RepositorioProgresso {
    private readonly prisma: PrismaClient

    constructor() {
        this.prisma = new PrismaClient()
    }

    async obterPorUsuarioECurso(
        usuarioId: string,
        cursoId: string,
    ): Promise<ProgressoCurso | null> {
        const progresso = await this.prisma.progressoCurso.findFirst({
            where: { usuarioId, cursoId },
            include: { aulas: { include: { aula: true } }, curso: true, usuario: true },
        })
        return progresso ? new ProgressoCurso(progresso) : null
    }

    async salvar(progresso: ProgressoCurso): Promise<ProgressoCurso> {
        const progressoAtual = await this.obterPorUsuarioECurso(
            progresso.usuario.id.valor,
            progresso.curso.id.valor,
        )
        const aulasParaRemover =
            progressoAtual?.aulasNaoEncontradas(progresso.aulas) ?? []

        const progressoCursoId = progressoAtual?.id.valor ?? progresso.id.valor
        const progressoCurso: Partial<ProgressoCursoDB> = {
            id: progressoCursoId,
            data: progresso.data,
            dataConclusao: progresso.dataConclusao,
            cursoId: progresso.curso.id.valor,
            usuarioId: progresso.usuario.id.valor,
        }

        await this.prisma.$transaction([
            this.prisma.progressoCurso.upsert({
                where: { id: progressoCursoId },
                update: progressoCurso,
                create: progressoCurso as any,
            }),
            ...progresso.aulas.map((pa: ProgressoAula) => {
                const aulaDB: ProgressoAulaDB = {
                    id: pa.id.valor,
                    dataInicio: pa.dataInicio,
                    dataConclusao: pa.dataConclusao,
                    aulaId: pa.aula.id.valor,
                    duracao: pa.duracao.emSegundos,
                    progressoCursoId,
                }
                return this.prisma.progressoAula.upsert({
                    where: { id: aulaDB.id ?? -1 },
                    update: aulaDB,
                    create: aulaDB,
                })
            }),
            ...aulasParaRemover.map((aula: ProgressoAula) =>
                this.prisma.progressoAula.delete({ where: { id: aula.id.valor } }),
            ),
        ])

        return progresso
    }
}
