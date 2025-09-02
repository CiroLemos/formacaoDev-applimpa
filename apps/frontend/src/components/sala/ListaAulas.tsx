import useSalaDeAula from "@/data/hooks/useSalaDeAula"
import BotaoAulaAssistida from "./BotaoAulaAssistida"

export default function ListaAulas() {
    const { curso, progresso, alternarMarcacaoAula, selecionarAula } =
        useSalaDeAula()

    function renderizarAulas() {
        return curso?.aulas?.map?.((aula, i) => {
            const selecionada = aula.id === progresso?.aulaSelecionada?.aula?.id
            const progressoAula = progresso?.aulas?.find?.((a) => a.aula?.id === aula.id)

            return (
                <div
                    key={aula.id}
                    className={`
                        flex items-center p-4 gap-4
                        ${selecionada ? "text-yellow-500 bg-zinc-700" : "bg-zinc-800"}
                    `}
                >
                    <BotaoAulaAssistida
                        marcado={progressoAula?.dataConclusao != null}
                        onClick={() => alternarMarcacaoAula(aula.id!)}
                    />
                    <div
                        className="flex flex-col flex-1  cursor-pointer"
                        onClick={() => selecionarAula(aula.id)}
                    >
                        <span className="font-black">
                            {i + 1}. {aula.nome}
                        </span>
                        <span className="text-xs text-zinc-400">
                            Duração: {aula.duracaoFormatada ?? "-"}
                        </span>
                    </div>
                </div>
            )
        })
    }
    return (
        <div className="flex flex-col bg-zinc-900 flex-1 p-2">
            {renderizarAulas()}
        </div>
    )
}
