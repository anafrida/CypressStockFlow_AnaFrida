
import LoginPage from "../../support/Pages/LoginPage";

describe('Validação do Login', () => {
    const loginPage = new LoginPage()

    beforeEach(() => {
        cy.visit('http://127.0.0.1:5500/index.html')
    });
    
    it('Realiza login com sucesso', () => {
        cy.fixture('Login').then((MassaDados) => {
            const loginValido = MassaDados.LoginValido
            loginPage.PreencherCampoEmail(loginValido.Email)
            loginPage.PreencherCampoSenha(loginValido.Senha)
            loginPage.ClicarNoBotaoEntrar()
        })

        cy.get('[data-cy="top-user-name"]')
            .should('be.visible')
            .and('have.text', 'Administrador')
    })

    it('Exibe erro com credenciais inválidas', () => {
        cy.fixture('Login').then((MassaDados) => {
            const loginInvalido = MassaDados.LoginInvalido
            loginPage.PreencherCampoEmail(loginInvalido.Email)
            loginPage.PreencherCampoSenha(loginInvalido.Senha)
            loginPage.ClicarNoBotaoEntrar()
        })

        cy.get('[data-cy="login-error"]')
            .should('be.visible')
            .and('have.text', 'E-mail ou senha inválidos.')
    })
})
