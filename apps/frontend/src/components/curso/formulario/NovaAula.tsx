import { Button, NumberInput, TextInput } from "@mantine/core"
import { AulaDTO } from "adapters"
import { IconPlus, IconX } from "@tabler/icons-react"
import { useState } from "react"
import useCurso from "@/data/hooks/useCadastroCurso"
import useMensagens from "@/data/hooks/useMensagens"

export interface NovaAulaProps {
    inline?: boolean
    posicao: number
}

export default function NovaAula(props: NovaAulaProps) {
    const { incluirAula } = useCurso()
    const { adicionarErro } = useMensagens()
    const [visivel, setVisivel] = useState<boolean>(false)
    const [aula, setAula] = useState<AulaDTO>({})

    async function salvarAula() {
        try {
            await incluirAula({ ...aula, visivel: true, ordem: props.posicao }, props.posicao)
            setVisivel(false)
            setAula({})
        } catch (e: any) {
            e.forEach?.((erro: string) => adicionarErro(erro))
        }
    }

    function cancelar() {
        setVisivel(false)
        setAula({})
    }

    function renderizarBotaoSeta() {
        return (
            <div className="flex items-center">
                <div className="flex items-center justify-center rounded-l-md bg-green-600 h-[28px] w-[40px] z-10">
                    <IconPlus className="text-white" />
                </div>
                <div className="-ml-[10px] bg-green-600 h-[20px] w-[20px] rotate-45 rounded-tr-sm"></div>
            </div>
        )
    }

    function renderizarFormulario() {
        return (
            <div className="flex gap-3 bg-zinc-900 border border-zinc-700 p-3 rounded-md items-end my-3">
                <TextInput
                    label="Nome"
                    value={aula?.nome ?? ""}
                    onChange={(e) => setAula({ ...aula, nome: e.target.value })}
                    className="flex-1"
                />
                <TextInput
                    label="Vídeo"
                    value={aula?.video ?? ""}
                    onChange={(e) => setAula({ ...aula, video: e.target.value })}
                    className="flex-1"
                />
                <NumberInput
                    label="Duração"
                    value={aula?.duracao ?? ""}
                    onChange={(valor) => setAula({ ...aula, duracao: +valor })}
                />
                <Button color="green" onClick={salvarAula}>
                    <IconPlus />
                </Button>
                <Button color="gray" onClick={cancelar}>
                    <IconX />
                </Button>
            </div>
        )
    }

    return (
        <div>
            {visivel ? (
                renderizarFormulario()
            ) : props.inline ? (
                <div className="group flex items-center h-3 hover:h-[42px]">
                    <button
                        className="hidden group-hover:block h-[28px]"
                        onClick={() => setVisivel(true)}
                    >
                        {renderizarBotaoSeta()}
                    </button>
                </div>
            ) : (
                <Button color="green" onClick={() => setVisivel(true)}>
                    <IconPlus />
                </Button>
            )}
        </div>
    )
}
