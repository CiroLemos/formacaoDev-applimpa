import { ProvedorToken } from 'core'
import jwt from 'jsonwebtoken'

export default class ProvedorJWT implements ProvedorToken {
    constructor(private segredo: string) {}

    gerar(payload: string | object): string {
        return jwt.sign(payload, this.segredo, { expiresIn: '15d' })
    }

    validar(token: string): string | object {
        return jwt.verify(token, this.segredo)
    }
}
