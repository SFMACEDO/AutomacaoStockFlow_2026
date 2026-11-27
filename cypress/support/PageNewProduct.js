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
        precoUnitarioProduto: '#product-price',
        localizacaoProduto: '#product-location',
        btnSalvarProduto: '[data-cy="product-save"]', 
        btnCancelarProduto: '[data-cy="product-cancel"]',
        msgSucessoProduto: '#toast',
        msgErroProduto: '#product-feedback'  //msg erro = Já existe um produto cadastrado com este SKU.
    }

}