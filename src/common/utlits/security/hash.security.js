import {hashSync,compareSync} from"bcrypt"

export const hash = ({plainText,salt_round=12}={})=>{
    return hashSync(plainText,salt_round)
}
export const compare = ({plainText,cipherText}={})=>{
    return hashSync(plainText,cipherText)
}