/// <reference types="cypress" />
import UsuariosPage from "../../support/Pages/UsuariosPage"

describe('Cadastrar Usuários', () => {
    const usuariosPage = new UsuariosPage()

    const cadastrarNovoUsuario = (usuario) => {
        cy.get('[data-cy="go-register"]').click()
        usuariosPage.preencherCampoNomeCompleto(usuario.NomeCompleto)
        usuariosPage.preencherCampoEmail(usuario.Email)
        usuariosPage.selecionarPerfilAcesso(usuario.PerfilAcesso)
        usuariosPage.preencherCampoSenha(usuario.Senha)
        usuariosPage.preencherCampoConfirmarSenha(usuario.ConfirmarSenha)
        usuariosPage.clicarBotaoCadastrarUsuario()
    }

    beforeEach(() => {
        cy.visit('/', {
            //onBeforeLoad: (window) => {
                //window.localStorage.removeItem('stockflow_demo_v1')
            //}
        })
    })

    it('Cadastra um novo usuário', () => {
        cy.fixture('Usuarios').then(({ NovoUsuario }) => {
            cadastrarNovoUsuario(NovoUsuario)

            cy.get('[data-cy="toast"]').should('be.visible').and('have.text', 'Usuário cadastrado com sucesso!')

            cy.get('[data-cy="login-email"]').should('have.value', NovoUsuario.Email)
                
        })
    })

    it('Valida o cadastro de um usuário existente ', () => {
        cy.fixture('Usuarios').then(({ UsuarioExistente }) => {
            cadastrarNovoUsuario(UsuarioExistente)

            cy.get('[data-cy="login-email"]')
                .should('have.value', UsuarioExistente.Email)

            cadastrarNovoUsuario(UsuarioExistente)

            usuariosPage.validarUsuarioExistente(
                'Já existe um usuário com este e-mail.'
            )
        })
    })
})
