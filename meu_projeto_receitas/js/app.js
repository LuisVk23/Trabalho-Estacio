const receitas = [
  {
    titulo: "Arroz de Couve-Flor",
    imagem: "img/arroz.jpg",
    preparo: "Deixe a couve-flor picada. Adicione os ingredientes e refogue bem...",
    ingredientes: ["Arroz", "Couve-Flor", "Cebola Média", "Azeite"]
  },
  {
    titulo: "Bolo de Café",
    imagem: "img/bolo.jpg",
    preparo: "Bata o açúcar, as gemas e o café. Adicione farinha e chocolate...",
    ingredientes: ["Farinha de Trigo", "Açúcar", "Café Coado", "Chocolate em Pó", "Ovos"]
  },
  {
    titulo: "Coxinha de Brigadeiro",
    imagem: "img/coxinha.jpg",
    preparo: "Junte o leite condensado, chocolate em pó e manteiga...",
    ingredientes: ["Leite Condensado", "Chocolate em Pó", "Manteiga", "Morango", "Chocolate Granulado"]
  }
];

function getListaIngredientes(receita) {
  let lista = "<ul>";
  lista += receita.ingredientes.map(item => `<li>${item}</li>`).reduce((acc, cur) => acc + cur, "");
  lista += "</ul>";
  return lista;
}

function getCard(receita) {
  return `
    <div class="card" style="width: 250px;">
      <img src="${receita.imagem}" class="card-img-top" alt="${receita.titulo}">
      <div class="card-body">
        <h5 class="card-title">${receita.titulo}</h5>
        <div class="card-text">
          ${getListaIngredientes(receita)}
          <hr>
          ${receita.preparo}
        </div>
      </div>
    </div>
  `;
}

function preencheCatalogo() {
  const pnl = document.getElementById("pnlCatalogo");
  const html = receitas.map(getCard).reduce((acc, cur) => acc + cur, "");
  pnl.innerHTML = html;
}