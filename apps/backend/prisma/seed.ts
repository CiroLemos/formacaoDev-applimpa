import { PrismaClient } from "@prisma/client"
import { faker } from "@faker-js/faker"

const prisma = new PrismaClient()

async function seed() {
    const usuario = {
        id: faker.string.uuid(),
        nome: "Usuário Admin",
        email: "admin@formacao.dev",
        // senha é... #Senha123
        senha: "$2b$10$9LQTRK3LRzIddKYW2C4MTelydFzk5Ys4JoROPajNqvYshhrn1PRa6",
        admin: true,
    }

    await prisma.usuario.create({ data: usuario })

    // Curso de React
    const cursoReactId = faker.string.uuid()
    const aulasReact = [
        {
            id: faker.string.uuid(),
            nome: "Primeiros Componentes",
            duracao: 4994,
            video: "https://www.youtube.com/embed/b2iWK08pCgs?si=gvkorjVnLEVVb_Q3",
            visivel: true,
            ordem: 1,
            cursoId: cursoReactId,
        },
        {
            id: faker.string.uuid(),
            nome: "Estado & Comunicação",
            duracao: 94 * 60 + 35,
            video: "https://www.youtube.com/embed/Eb4ZenR9qcY?si=1hHkKP0z79rWfvkS",
            visivel: true,
            ordem: 2,
            cursoId: cursoReactId,
        },
        {
            id: faker.string.uuid(),
            nome: "Condicionais & Listas",
            duracao: 115 * 60 + 14,
            video: "https://www.youtube.com/embed/yM_-sra9g1Y?si=kI1krc7eCNDz18y6",
            visivel: true,
            ordem: 3,
            cursoId: cursoReactId,
        },
    ]

    const cursoReact = {
        id: cursoReactId,
        nome: "Fundamentos de React",
        preco: +100,
        duracao: aulasReact.reduce((acc, aula) => acc + aula.duracao, 0),
        quantidadeDeAulas: aulasReact.length,
        publicado: true,
        descricao:
            "Aprenda os fundamentos de React e desenvolva aplicações web modernas e performáticas.",
        imagem: "https://import.cdn.thinkific.com/220759/zuFIkygQTdOjJWaXgCA5_WhatsApp%20Image%202020-09-03%20at%2016.22.57.jpg",
    }

    await prisma.$transaction([
        prisma.curso.create({ data: cursoReact }),
        ...aulasReact.map((aula: any) => prisma.aula.create({ data: aula })),
    ])

    // Curso de Angular
    const cursoAngularId = faker.string.uuid()
    const aulasAngular = [
        {
            id: faker.string.uuid(),
            nome: "Visão Geral do Angular",
            duracao: 21 * 60 + 30,
            video: "https://www.youtube.com/embed/NCrWXZtlc7Q?si=WyqmlOgAgknKf_E2",
            visivel: true,
            ordem: 1,
            cursoId: cursoAngularId,
        },
        {
            id: faker.string.uuid(),
            nome: "Conceitos Essenciais",
            duracao: 24 * 60 + 22,
            video: "https://www.youtube.com/embed/3awrN3uDDCY?si=GlbjlUZg0cYvC8h3",
            visivel: true,
            ordem: 2,
            cursoId: cursoAngularId,
        },
        {
            id: faker.string.uuid(),
            nome: " Iniciando o Projeto",
            duracao: 13 * 60 + 39,
            video: "https://www.youtube.com/embed/JMCMjbMhjyY?si=K30eyJPVKik8SJz2",
            visivel: true,
            ordem: 3,
            cursoId: cursoAngularId,
        },
    ]

    const cursoAngular = {
        id: cursoAngularId,
        nome: "Fundamentos de Angular",
        preco: 89.90,
        duracao: aulasAngular.reduce((acc, aula) => acc + aula.duracao, 0),
        quantidadeDeAulas: aulasAngular.length,
        publicado: true,
        descricao:
            "Aprenda os fundamentos de Angular e desenvolva aplicações web modernas e performáticas.",
        imagem: "https://import.cdn.thinkific.com/220759/VcZRU85Tqew44oSvSRqu_Angular.png",
    }

    await prisma.$transaction([
        prisma.curso.create({ data: cursoAngular }),
        ...aulasAngular.map((aula: any) => prisma.aula.create({ data: aula })),
    ])
}

seed()
