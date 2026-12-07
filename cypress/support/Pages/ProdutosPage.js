class ProdutosPage {
    // Página com os elementos e ações da tela de produtos.
    elementos = {
        CampoNomeProduto: '[data-cy="product-name"]',
        CampoCodigoSKU: '[data-cy="product-sku"]',
        CampoCategoria: '[data-cy="product-category"]',
        CampoFornecedor: '[data-cy="product-supplier"]',
        CampoQuantidadeInicial: '[data-cy="product-quantity"]',
        CampoEstoqueMinimo: '[data-cy="product-minimum"]',
        CampoPrecoUnitario: '[data-cy="product-price"]',
        CampoLocalizacao: '[data-cy="product-location"]',
        BotaoSalvarProduto: '[data-cy="product-save"]',
        MensagemFeedback: '[data-cy="product-feedback"]',
        Notificacao: '[data-cy="toast"]',
        LinhaProduto: '[data-cy="product-row"]'
    }

    preencherFormulario(produto) {
        cy.get(this.elementos.CampoNomeProduto).type(produto.nome)
        cy.get(this.elementos.CampoCodigoSKU).type(produto.sku)
        cy.get(this.elementos.CampoCategoria).select(produto.categoria)
        cy.get(this.elementos.CampoFornecedor).type(produto.fornecedor)
        cy.get(this.elementos.CampoQuantidadeInicial).type(produto.quantidade)
        cy.get(this.elementos.CampoEstoqueMinimo).type(produto.minimo)
        cy.get(this.elementos.CampoPrecoUnitario).type(produto.preco)
        cy.get(this.elementos.CampoLocalizacao).type(produto.localizacao)
    }

    salvarProduto() {
        cy.get(this.elementos.BotaoSalvarProduto).click()
    }

    validarMensagemSucesso() {
        cy.get(this.elementos.Notificacao)
            .should('be.visible')
            .and('have.text', 'Produto cadastrado com sucesso!')
    }

    validarProdutoNoEstoque(produto) {
        cy.get(this.elementos.LinhaProduto)
            .filter((_, row) => row.textContent.includes(produto.sku))
            .should('have.length', 1)
            .and('contain', produto.nome)
    }

    validarSKUDuplicado() {
        cy.get(this.elementos.MensagemFeedback)
            .should('have.text', 'Já existe um produto cadastrado com este SKU.')
    }
}

export default ProdutosPage