interface Livro {
  id: number;
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

const livros: Livro[] = [];

// adicionar livro
function adicionarLivro(livro: Livro): void {
  livros.push(livro);
}

// listar livros
function listarLivros(): void {
  console.log("Lista de livros:");

  livros.forEach(livro => {
    console.log(
      `${livro.id} - ${livro.titulo} (${livro.autor}) - ${
        livro.disponivel ? "Disponível" : "Emprestado"
      }`
    );
  });
}

// emprestar livro
function emprestarLivro(id: number): void {
  const livro = livros.find(l => l.id === id);

  if (livro) {
    livro.disponivel = false;
    console.log(`Livro "${livro.titulo}" emprestado.`);
  } else {
    console.log("Livro não encontrado.");
  }
}

// TESTE DO SISTEMA
adicionarLivro({
  id: 1,
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  ano: 1899,
  disponivel: true
});

listarLivros();

emprestarLivro(1);

listarLivros();