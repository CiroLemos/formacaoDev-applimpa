export default interface ErroValidacao {
    codigo: string
    atributo?: string
    valor?: any
    mensagem?: string
    [extras: string]: any
}
