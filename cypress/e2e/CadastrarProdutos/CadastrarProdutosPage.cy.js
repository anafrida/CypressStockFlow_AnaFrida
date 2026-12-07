/// <reference types="cypress" />
import ProdutosPage from "../../Support/Pages/ProdutosPage"
import LoginPage from "../../support/Pages/LoginPage"

describe('Cadastrar produtos', () => {
    const produtosPage = new ProdutosPage()

    const mapearProduto = (produto) => ({
        nome: produto.NomeProduto,
        sku: produto.Codigo_SKU,
        categoria: produto.Categoria,
        fornecedor: produto.Fornecedor,
        quantidade: produto.QtdeInicial,
        minimo: produto.EstoqueMinimo,
        preco: produto.PrecoUnitario,
        localizacao: produto.Localizacao
    })

    beforeEach(() => {
        cy.visit('/', {
            onBeforeLoad: (window) => {
                window.localStorage.removeItem('stockflow_demo_v1')
            }
        })

        const loginPage = new LoginPage()
        cy.fixture('Login').then((MassaDados) => {
            const loginValido = MassaDados.LoginValido
            loginPage.PreencherCampoEmail(loginValido.Email)
            loginPage.PreencherCampoSenha(loginValido.Senha)
            loginPage.ClicarNoBotaoEntrar()
            cy.get('[data-cy="dashboard-new-product"]').click()
        })
    })

    it('cadastra um produto e o exibe no estoque', () => {
        cy.fixture('Produtos').then((DadosProdutos) => {
            const novoProduto = mapearProduto(DadosProdutos.Produto1)
            produtosPage.preencherFormulario(novoProduto)
            produtosPage.salvarProduto()
            produtosPage.validarMensagemSucesso()
            produtosPage.validarProdutoNoEstoque(novoProduto)
        })
    })

    it('rejeita o cadastro de um produto com SKU já existente', () => {
        cy.fixture('Produtos').then(({ Produto1 }) => {
            const produtoDuplicado = mapearProduto({
                ...Produto1,
                Codigo_SKU: 'NOTE-001'
            })

            produtosPage.preencherFormulario(produtoDuplicado)
            produtosPage.salvarProduto()
            produtosPage.validarSKUDuplicado()
        })
    })
})
