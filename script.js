const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite o nome da música: ", async (musicaInformada) => {
  const musicaEncontrada = await buscaMusica(musicaInformada);

  if (musicaEncontrada) {
    console.log(
      `🎵 Música: ${musicaEncontrada.titulo}\n🎤 Artista: ${musicaEncontrada.artista}\n🔗 Link: ${musicaEncontrada.link}`
    );
  } else {
    console.log("Música não encontrada");
  }

  rl.close();
});

async function buscaMusica(musicaInformada) {
  try {
    const response = await fetch(
      `https://api.deezer.com/search?q=${encodeURIComponent(musicaInformada)}`
    );
    const dados = await response.json();
    return {
      titulo: dados.data[0].title,
      artista: dados.data[0].artist.name,
      link: dados.data[0].link,
    };
  } catch (erro) {
    console.log("Deu erro", erro);
  }
}
