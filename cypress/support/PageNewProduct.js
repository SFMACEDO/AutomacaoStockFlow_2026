class NewProductPage {
    // Página com elementos e ações da tela de novo produto

    elementos = {
        msgTelaNovoProduto: '#page-product-form > .page-head > div > p',
        nomeProduto: '#product-name',
        codigoProduto: '#product-sku',
        categoriaProduto: '#product-category',
        fornecedorProduto: '#product-supplier',
        quantidadeProduto: '#product-quantity',
        estoqueMinimoProduto: '#product-minimum',
        precoUnitarioProduto: '[data-cy="product-price"]',
        localizacaoProduto: '#product-location',
        btnSalvarProduto: '[data-cy="product-save"]', 
        btnCancelarProduto: '[data-cy="product-cancel"]',
        msgSucessoProduto: '#toast',
        msgErroProduto: '#product-feedback'  //msg erro = Já existe um produto cadastrado com este SKU.
    }

    preencherFormularioNovoProduto(produto) {
        cy.get(this.elementos.nomeProduto).type(produto.nome);
        cy.get(this.elementos.codigoProduto).type(produto.codigo);
        cy.get(this.elementos.categoriaProduto).select(produto.categoria);
        cy.get(this.elementos.fornecedorProduto).type(produto.fornecedor);
        cy.get(this.elementos.quantidadeProduto).should('be.visible')
        .clear().type(String(produto.quantidade));
        cy.get(this.elementos.estoqueMinimoProduto).should('be.visible').clear()
        .type(String(produto.estoqueMinimo));
        cy.get(this.elementos.precoUnitarioProduto).should('be.visible')
        .type(String(produto.precoUnitario));
        cy.get(this.elementos.localizacaoProduto)
        .should('be.visible').clear().type(produto.localizacao);
    }

    salvarProduto() {
        cy.get(this.elementos.btnSalvarProduto).click();
    }

    validarMensagemSucessoProduto(mensagem) {
        cy.get(this.elementos.msgSucessoProduto).should('be.visible').should('contain.text', mensagem);
    }

    validarMensagemErroProduto(mensagemErro) {
        cy.get(this.elementos.msgErroProduto).should('be.visible').should('contain.text', mensagemErro);
    }

}

export default NewProductPage;
