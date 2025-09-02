import React from "react"

export interface TituloProps {
    principal: string
    secundario?: string
    icone?: any
}

export default function Titulo(props: TituloProps) {
    return (
        <div className="flex gap-3">
            <div className="flex justify-center items-center p-3 bg-zinc-700 rounded-md">
                {React.cloneElement(props.icone, { size: 24 })}
            </div>
            <div className="flex flex-col">
                <h1 className="text-2xl font-black">{props.principal}</h1>
                {props.secundario && (
                    <h2 className="text-sm text-gray-500">{props.secundario}</h2>
                )}
            </div>
        </div>
    )
}
