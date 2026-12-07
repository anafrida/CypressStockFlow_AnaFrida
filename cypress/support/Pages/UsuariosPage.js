class UsuariosPage {
    //Página com os elementos e ações da tela de Usuário
    elementos = {
        CampoNomeCompleto: '[data-cy="register-name"]',
        CampoEmail: '[data-cy="register-email"]',
        CampoPerfilAcesso: '[data-cy="register-role"]',
        CampoSenha: '[data-cy="register-password"]',
        CampoConfirmarSenha: '[data-cy="register-confirm"]',
        BotaoCadastrarUsuario: 'button[data-cy="register-submit"]'
    }

    preencherCampoNomeCompleto(NomeCompleto){
        cy.get(this.elementos.CampoNomeCompleto).type(NomeCompleto)
    }

    preencherCampoEmail(Email){
        cy.get(this.elementos.CampoEmail).type(Email)
    }

    selecionarPerfilAcesso(PerfilAcesso){
        cy.get(this.elementos.CampoPerfilAcesso).select(PerfilAcesso)
    }   

    preencherCampoSenha(Senha){
        cy.get(this.elementos.CampoSenha).type(Senha)
    }

    preencherCampoConfirmarSenha(ConfirmarSenha){
        cy.get(this.elementos.CampoConfirmarSenha).type(ConfirmarSenha)
    }   

    clicarBotaoCadastrarUsuario(){
        cy.get(this.elementos.BotaoCadastrarUsuario).click()        
    }

    validarUsuarioExistente(Msg1){
        cy.get('[data-cy="register-error"]')
            .should('be.visible')
            .and('have.text',Msg1)
    }

    validarCampoObrigatorio(campo){
        cy.get(campo).should(($campo) => {
            expect($campo[0].validity.valueMissing).to.be.true
        })
    }

    validarMensagemErroLogin(mensagem){
        cy.get('[data-cy="login-error"]')
            .should('be.visible')
            .and('have.text',mensagem)
    }
} export default UsuariosPage