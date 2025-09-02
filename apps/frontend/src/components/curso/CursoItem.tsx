import { Badge, Card } from "@mantine/core"
import { CursoDTO } from "adapters"
import Image from "next/image"

export interface CursoItemProps {
    curso: CursoDTO
    destaque?: string
    corDestaque?: string
    children?: any
}

export default function CursoItem(props: CursoItemProps) {
    return (
        <Card shadow="sm" padding="lg" radius="md" withBorder className="relative w-64">
            <Card.Section className="relative w-64 h-40">
                <Image
                    src={props.curso.imagem!}
                    alt="Image Curso"
                    objectFit="cover"
                    layout="fill"
                />
            </Card.Section>
            {props.destaque ? (
                <Badge color={props.corDestaque ?? "pink"} size="lg" className="absolute right-2">
                    {props.destaque}
                </Badge>
            ) : null}
            <div className="flex flex-col gap-2.5 my-4">
                <span className="font-black">{props.curso.nome}</span>
                <span className="text-xs text-zinc-400">{props.curso.descricao}</span>
            </div>
            {props.children}
        </Card>
    )
}
