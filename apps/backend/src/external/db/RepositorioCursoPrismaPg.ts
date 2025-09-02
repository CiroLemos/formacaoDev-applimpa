import { PrismaClient, Curso as CursoDB, Aula as AulaDB, Prisma } from "@prisma/client"
import { Curso, RepositorioCurso, Pagina, Aula, AulaProps } from "core"

export default class RepositorioCursoPrismaPg implements RepositorioCurso {
    private readonly prisma: PrismaClient

    constructor() {
        this.prisma = new PrismaClient()
    }

    async obterPagina(pagina: Pagina, apenasPublicados: boolean): Promise<Curso[]> {
        const args: Prisma.CursoFindManyArgs = {
            skip: (pagina.numero - 1) * pagina.tamanho,
            take: pagina.tamanho,
            orderBy: { updatedAt: "desc" },
        }
        if (apenasPublicados) args.where = { publicado: true }
        const cursos = await this.prisma.curso.findMany(args)
        return cursos.map((p: any) => new Curso(p))
    }

    obterQtde(): Promise<number> {
        return this.prisma.curso.count()
    }

    async obterPorId(id: string): Promise<Curso | null> {
        if (!id) return null
        const curso = await this.prisma.curso.findUnique({
            where: { id },
            include: { aulas: true },
        })
        return curso ? new Curso(curso) : null
    }

    async salvar(curso: Curso): Promise<Curso> {
        const cursoAtual = await this.obterPorId(curso.id.valor)
        const aulasParaRemover = cursoAtual?.aulas.naoEncontradas(curso.aulas).props ?? []

        const cursoDB: Partial<CursoDB> = {
            id: curso.id.valor,
            nome: curso.nome.completo,
            descricao: curso.descricao.completo,
            quantidadeDeAulas: curso.quantidadeDeAulas.valor,
            duracao: curso.duracao.emSegundos,
            imagem: curso.imagem.valor,
            preco: curso.preco.valor,
            publicado: curso.publicado,
        }

        await this.prisma.$transaction([
            this.prisma.curso.upsert({
                where: { id: curso.id.valor ?? -1 },
                update: cursoDB,
                create: cursoDB as any,
            }),
            ...curso.aulas.props.map((aula: AulaProps) => {
                const aulaDB: Partial<AulaDB> = {
                    id: aula.id,
                    nome: aula.nome,
                    video: aula.video,
                    visivel: aula.visivel,
                    duracao: aula.duracao,
                    ordem: aula.ordem,
                    cursoId: curso.id.valor,
                }
                return this.prisma.aula.upsert({
                    where: { id: aulaDB.id },
                    update: aulaDB,
                    create: aulaDB as any,
                })
            }),
            ...aulasParaRemover.map((aula: any) =>
                this.prisma.aula.delete({ where: { id: aula.id } }),
            ),
        ])

        return curso
    }

    async excluir(id: string): Promise<Curso | null> {
        const curso = await this.obterPorId(id)
        if (!curso) return null
        await this.prisma.$transaction([
            this.prisma.aula.deleteMany({ where: { cursoId: id } }),
            this.prisma.curso.delete({ where: { id } }),
        ])
        return curso
    }
}
