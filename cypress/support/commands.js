import LoginPage from './../support/Pages/LoginPage'

Cypress.Commands.add('Login', (Email, Senha) => {
    cy.visit('/')
    const loginPage = new LoginPage()
    loginPage.PreencherCampoEmail(Email)
    loginPage.PreencherCampoSenha(Senha)
    loginPage.ClicarNoBotaoEntrar()
})