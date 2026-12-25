# Museu do Futuro — PIM 2º semestre

Modelo de Projeto Integrador Multidisciplinar (PIM) do 2º semestre de ADS: sistema de compras e apresentação de um museu multitemático.

## Versão web remodernizada (2026)

A ideia do Museu do Futuro é fazer uma apresentação futurista de temas da atualidade utilizando um processo de imersão, para que a pessoa se sinta literalmente dentro do evento — sendo muito mais do que apenas um visitante ou telespectador, servindo realmente como um integrante do evento.

O sistema original, feito em C para rodar no terminal do Windows em 2023, ganhou uma versão web no mesmo padrão dos projetos atuais do autor:

- **Site:** https://domfelipe96.github.io/museu-do-futuro/
- Página do museu com 4 temas atualizados de esportes e artes (Copa do Mundo Feminina 2027 no Brasil, Olimpíadas Los Angeles 2028, Arte Urbana e Grafite e Cinema Brasileiro Contemporâneo), escolhidos pelo autor em 25/12/2026
- Enquete específica em cada tema, liberada ao selecionar o tema no ingresso, com voto salvo no banco (um por pessoa, com troca) e resultado em quantidade de votos, sem porcentagem
- Conta própria com tela de perfil (estatísticas e histórico de visitas), compra de ingresso (integral, meia-entrada ou isenta) com forma de pagamento registrada (dinheiro, débito, crédito ou PIX; isenta sem pagamento) salva no banco e questionário de opinião por tema
- Cada tema mostra a quantidade real de ingressos vendidos e o horário fictício da próxima sessão (sábado à noite, pico de cinema)
- Site público somente do cliente: deslogado, a tela inicial é minimalista (texto curto da exposição futurista atual + login, cadastro e recuperar senha), sem temas/enquetes/compra visíveis; após entrar, o fluxo do cliente continua (temas, enquetes, compra e perfil). O acesso de gestor/dashboard não existe neste site — ele fica apenas no espaço privado do projeto
- Código em `docs/` (HTML, CSS e JavaScript), publicado via GitHub Pages a partir da `main`

## Original (2023)

Preservado na raiz do repositório como registro histórico:

- `SistemaMuseuFuturo.c` — código-fonte em C (316 linhas)
- `SistemaMuseuFuturo.exe` — executável compilado
- `respostas.csv` — registros de teste da equipe
- `PIM 2 SEMESTRE FINALIZADO.pdf` — documentação do projeto
- `BANNER PIM.jpg` e `MAPEAMENTO HENRIQUE.png` — material de apresentação

Temas originais da exposição (2023): 100 anos da Semana de Arte Moderna, 150 anos de Santos Dumont, Jogos Olímpicos de Paris 2024 e 20ª Semana Nacional de Ciência e Tecnologia.

Autor: Felipe Domiciano de Menezes.
