import { Request, Response } from "express";

/* 
         Controle 
1. Receber as requições HTTP
2. Validar dados
3. Validar regras de negocio
4. Comunicar com a camada MODEL
 */


//Parte 1 -> funções que caregam paginas 

//Função que carrega a pagina de login
export function carregar_login (req: Request, res: Response){
    res.render('login')
}

//Função que carrega a pagina de usuarios
export function carregar_lista(req: Request, res: Response){
    res.render('listar_usuario');
}