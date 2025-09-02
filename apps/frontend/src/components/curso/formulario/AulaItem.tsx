import { AulaDTO } from "adapters"
import { Button, NumberInput, TextInput } from "@mantine/core"
import {
    IconArrowDown,
    IconArrowUp,
    IconEye,
    IconEyeOff,
    IconTrash,
} from "@tabler/icons-react"
import useCurso from "@/data/hooks/useCadastroCurso"

export interface AulaItemProps {
    aula: AulaDTO
    aulaAlterada: (aula: AulaDTO) => void
}

export default function AulaItem(props: AulaItemProps) {
    const { moverAulaPraBaixo, moverAulaPraCima, alternarVisibilidadeAula, excluirAula } =
        useCurso()
    return (
        <div
            className="
                flex gap-2 odd:bg-zinc-800 even:bg-zinc-700 p-3 rounded-md
            "
        >
            <TextInput
                value={props.aula.nome}
                onChange={(e) =>
                    props.aulaAlterada({ ...props.aula, nome: e.target.value })
                }
                className={`flex-1 ${props.aula.visivel ? "" : "line-through"}`}
            />
            <TextInput
                value={props.aula.video}
                onChange={(e) =>
                    props.aulaAlterada({ ...props.aula, video: e.target.value })
                }
                className={`flex-1 ${props.aula.visivel ? "" : "line-through"}`}
            />
            <NumberInput
                value={props.aula.duracao}
                onChange={(valor) =>
                    props.aulaAlterada({ ...props.aula, duracao: +valor })
                }
            />
            <Button
                color="rgba(154, 0, 255, 1)"
                onClick={() => moverAulaPraBaixo(props.aula.id!)}
            >
                <IconArrowDown />
            </Button>
            <Button
                color="rgba(132, 0, 219, 1)"
                onClick={() => moverAulaPraCima(props.aula.id!)}
            >
                <IconArrowUp />
            </Button>
            <Button
                color="rgba(107, 107, 107, 1)"
                onClick={() => alternarVisibilidadeAula(props.aula.id!)}
            >
                {props.aula.visivel ? <IconEye /> : <IconEyeOff />}
            </Button>
            <Button color="red" onClick={() => excluirAula(props.aula.id!)}>
                <IconTrash />
            </Button>
        </div>
    )
}
