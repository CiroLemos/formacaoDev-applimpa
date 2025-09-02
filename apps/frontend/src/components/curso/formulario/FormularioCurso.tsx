import { Button, Divider, Modal, NumberInput, Switch, TextInput } from "@mantine/core"
import useCurso from "@/data/hooks/useCadastroCurso"
import AulaItem from "./AulaItem"
import NovaAula from "./NovaAula"
import { useState } from "react"
import { IconTrash, IconX } from "@tabler/icons-react"

export default function FormularioCurso() {
    const [confirmarExclusao, setConfirmarExclusao] = useState(false)
    const [textoExclusao, setTextoExclusao] = useState<string>("")
    const { curso, salvarCurso, excluirCurso, selecionarCurso } = useCurso()

    function alterarAtributo(atributo: string) {
        return (e: any) =>
            selecionarCurso({
                ...curso,
                [atributo]: e.target?.value ?? e,
            })
    }

    function cancelarExclusao() {
        setConfirmarExclusao(false)
        setTextoExclusao("")
    }

    function renderizarAulas() {
        return curso?.aulas?.map((aula, i) => (
            <>
                <NovaAula inline posicao={i} />
                <AulaItem
                    key={aula.id}
                    aula={aula}
                    aulaAlterada={(aula) => {
                        selecionarCurso({
                            ...curso,
                            aulas: curso.aulas!.map((a) =>
                                a.id === aula.id ? aula : a,
                            ),
                        })
                    }}
                />
            </>
        ))
    }

    function renderizarConfirmarExclusao() {
        return (
            <Modal
                opened={confirmarExclusao}
                onClose={() => setConfirmarExclusao(false)}
                title="Confirmar exclusão"
                centered
            >
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                        <div>
                            Escreva{" "}
                            <span className="font-bold text-red-400">EXCLUIR</span> para
                            confirmar a exclusão do curso
                        </div>
                        <TextInput
                            value={textoExclusao}
                            onChange={(e) => setTextoExclusao(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3">
                        <Button
                            color="red"
                            leftSection={<IconTrash />}
                            disabled={textoExclusao !== "EXCLUIR"}
                            onClick={() => excluirCurso(curso?.id!)}
                        >
                            Confirmar
                        </Button>
                        <Button
                            color="gray"
                            leftSection={<IconX />}
                            onClick={cancelarExclusao}
                        >
                            Cancelar
                        </Button>
                    </div>
                    <div className="text-white-500 text-sm">
                        Não é possível desfazer essa ação!
                    </div>
                </div>
            </Modal>
        )
    }

    return (
        <div className="flex flex-col gap-3">
            <span className="text-2xl font-black">Formulário de Curso</span>
            <TextInput
                label="Nome"
                value={curso?.nome ?? ""}
                onChange={alterarAtributo("nome")}
            />
            <TextInput
                label="Descrição"
                value={curso?.descricao ?? ""}
                onChange={alterarAtributo("descricao")}
            />
            <NumberInput
                label="Preço"
                value={curso?.preco ?? 0}
                onChange={alterarAtributo("preco")}
                decimalScale={2}
                fixedDecimalScale
                allowNegative={false}
                decimalSeparator=","
            />
            <TextInput
                type="url"
                label="Imagem"
                value={curso?.imagem ?? ""}
                onChange={alterarAtributo("imagem")}
            />
            <Switch
                label="Publicado"
                checked={curso?.publicado ?? false}
                onChange={e => alterarAtributo("publicado")(e.target.checked)}
            />
            <div className="py-3">
                <Divider />
            </div>
            <div className="flex flex-col gap-3">
                <span className="text-xl font-black">Aulas</span>
                <div className="flex flex-col">{renderizarAulas()}</div>
                <NovaAula posicao={curso?.aulas?.length ?? 0} />
            </div>

            <div className="py-3">
                <Divider />
            </div>
            <div className="flex gap-3">
                <Button
                    onClick={() => salvarCurso(curso!)}
                    className="bg-blue-500 p-2 rounded"
                >
                    Salvar
                </Button>
                <Button
                    onClick={() => selecionarCurso(null)}
                    className="bg-zinc-500 p-2 rounded"
                    color="gray"
                >
                    Cancelar
                </Button>
                <div className="flex-1"></div>
                {curso?.id && (
                    <Button onClick={() => setConfirmarExclusao(true)} color="red">
                        Excluir
                    </Button>
                )}
            </div>
            {renderizarConfirmarExclusao()}
        </div>
    )
}
