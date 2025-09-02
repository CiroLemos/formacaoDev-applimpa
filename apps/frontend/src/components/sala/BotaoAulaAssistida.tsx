import { IconCheck } from "@tabler/icons-react"

export interface BotaoAulaAssistidaProps {
    marcado: boolean
    onClick?: () => void
}

export default function BotaoAulaAssistida(props: BotaoAulaAssistidaProps) {
    return (
        <button
            className="flex justify-center items-center h-8 w-8 cursor-pointer"
            onClick={props.onClick}
        >
            <div
                className={`
                    flex rounded-full ${props.marcado ? "h-8 w-8" : "h-6 w-6"}
                    border border-dashed border-zinc-400
                `}
            >
                {props.marcado && (
                    <div className="flex justify-center items-center bg-green-500 rounded-full w-6 h-6 m-auto">
                        <IconCheck size={18} className="text-white" />
                    </div>
                )}
            </div>
        </button>
    )
}
