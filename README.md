# CinePrime

Aplicativo em React Native com Expo para organizar filmes que você já assistiu
e os que deseja assistir. Os cadastros ficam somente na memória enquanto o
aplicativo está aberto; não sendo necessário configurar API ou banco de dados.

## Requisitos

- Node.js LTS e npm
- Expo Go em um celular para testar no dispositivo (opcional)

## Executar

No PowerShell do Windows, use os executáveis `.cmd` para evitar o bloqueio de
scripts `.ps1` pela política de execução do sistema:

```bash
npm.cmd install
npm.cmd run start
```

Use o código QR exibido pelo Expo Go para abrir no celular. Para executar no
navegador, use `npm.cmd run web`.

No macOS, Linux ou Prompt de Comando do Windows, os comandos equivalentes são
`npm install`, `npx expo start` e `npm run web`.

## Recursos

- Galeria horizontal de filmes em destaque, curada localmente com base no
  ranking mundial de bilheteria de 2026; os títulos podem ser atualizados na
  lista de destaques (`highlights`) em `App.tsx`
  ([fonte do ranking](https://www.boxofficemojo.com/year/world/2026/)).
  As capas são fornecidas pelo TMDB; o aplicativo não é endossado ou certificado
  pelo TMDB.
- Cadastro de título, gênero e situação do filme, com validação dos campos.
- Lista com total de filmes, estado vazio e identificadores únicos.
- Janela de detalhes com gênero e situação; ao fechá-la, a lista permanece intacta.
