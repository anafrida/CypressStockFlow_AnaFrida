class LoginPage {
    //Página com os elementos e ações da tela de Login
    elementos = {
        CampoEmail: '[data-cy="login-email"]',
        CampoSenha: '[data-cy="login-password"]',
        BotaoEntrar: 'button[data-cy="login-submit"]'
    }

    PreencherCampoEmail(Email){
        cy.get(this.elementos.CampoEmail).type(Email)
    }

    PreencherCampoSenha(Senha){
        cy.get(this.elementos.CampoSenha).type(Senha)
    }

    ClicarNoBotaoEntrar(){
        cy.get(this.elementos.BotaoEntrar).click()
    }

} export default LoginPage