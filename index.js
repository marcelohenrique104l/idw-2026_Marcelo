const URL_API = "https://fakestoreapi.com/products";

let listaProdutos = [];

let quantidadeCarrinho = 0;

async function buscarProdutos() {
  const containerProdutos = document.getElementById("produtos");

  try {
    const resposta = await fetch(URL_API);

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }

    listaProdutos = await resposta.json();

    exibirProdutos(listaProdutos);
  } catch (error) {
    containerProdutos.textContent =
      "Erro ao carregar produtos. Tente novamente mais tarde.";

    console.error("Erro ao buscar produtos:", error);
  }
}

function criarCardProduto(produto) {
  const card = document.createElement("article");
  card.classList.add("card-produto");

  const imagem = document.createElement("img");
  imagem.src = produto.image;
  imagem.alt = produto.title;

  const titulo = document.createElement("h3");
  titulo.textContent = produto.title;

  const preco = document.createElement("p");
  preco.classList.add("preco");
  preco.textContent = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });

  const botaoDetalhes = document.createElement("a");
  botaoDetalhes.classList.add("botao-detalhes");
  botaoDetalhes.href = `detalhes.html?id=${produto.id}`;
  botaoDetalhes.textContent = "Ver detalhes";

  const botao = document.createElement("button");
  botao.classList.add("botao-carrinho");
  botao.textContent = "Adicionar ao carrinho";

  botao.addEventListener("click", function () {
    adicionarAoCarrinho(produto);
  });

  card.append(
    imagem,
    titulo,
    preco,
    botaoDetalhes,
    botao
  );

  return card;
}

function exibirProdutos(produtos) {
  const containerProdutos = document.getElementById("produtos");

  containerProdutos.replaceChildren();

  if (produtos.length === 0) {
    containerProdutos.textContent = "Nenhum produto encontrado.";
    return;
  }

  produtos.forEach(function (produto) {
    containerProdutos.append(criarCardProduto(produto));
  });
}

function filtrarProdutos() {
  const categoria =
    document.getElementById("categoria").value;

  const produtosFiltrados =
    categoria === "all"
      ? listaProdutos
      : listaProdutos.filter(function (produto) {
          return produto.category === categoria;
        });

  exibirProdutos(produtosFiltrados);
}

function adicionarAoCarrinho(produto) {
  quantidadeCarrinho++;

  const contador =
    document.getElementById("quantidade-carrinho");

  contador.textContent = quantidadeCarrinho;

  console.log("Produto adicionado:", produto.title);
}

const seletorCategoria =
  document.getElementById("categoria");

seletorCategoria.addEventListener(
  "change",
  filtrarProdutos
);

buscarProdutos();
