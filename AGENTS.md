Este é um aplicativo móvel feito com Expo e React Native. Priorize abordagens voltadas primeiro para dispositivos móveis, desempenho e compatibilidade entre plataformas.

## O Expo mudou — não confie em informações desatualizadas

O Expo pode introduzir mudanças incompatíveis a cada versão do SDK. APIs conhecidas podem ter sido renomeadas, movidas ou removidas. Antes de escrever código que use uma API do Expo, EAS ou React Native:

1. Leia a versão principal do pacote `expo` em `package.json`.
2. Consulte a documentação correspondente à versão: `https://docs.expo.dev/versions/v<major>.0.0/`
3. Para os demais assuntos, consulte https://docs.expo.dev/llms.txt — um índice da documentação do Expo que também corrige equívocos comuns de modelos de linguagem. Siga os links até a página específica de que precisa; não responda apenas com base na memória.

## Comandos

Se o projeto usar Bun (arquivo `bun.lock` presente), use `bunx` em vez de `npx`.

```bash
npx expo install <package>  # Use sempre em vez de npm/yarn/pnpm/bun add; escolhe versões compatíveis com o SDK
npx expo start              # Inicia o servidor de desenvolvimento
npx expo lint               # Executa o lint
npx tsc --noEmit            # Verifica os tipos
npx expo-doctor             # Diagnostica problemas de dependências e configuração
npx expo install --fix      # Corrige versões incompatíveis dos pacotes
```

Execute o lint e a verificação de tipos antes de considerar qualquer tarefa concluída.

## Navegação e rotas

- Use **Expo Router** para toda a navegação. As rotas ficam em `src/app/`: cada arquivo nessa pasta representa uma tela, e os arquivos `_layout.tsx` definem os navegadores. Mantenha fora de `src/app/` o código que não é de rota (componentes, ganchos do React e utilitários).
- Importe `Link`, `router` e `useLocalSearchParams` de `expo-router`.
- Documentação: https://docs.expo.dev/router/introduction.md

## Compilações com EAS

Use o EAS para compilar, assinar e enviar o aplicativo pela nuvem (`eas build`, `eas submit`) e publicar atualizações remotas (`eas update`), sem precisar do Xcode ou do Android Studio localmente. Em projetos com Bun, execute a CLI do EAS com `bunx eas-cli <command>`; nos demais, use `npx eas-cli@latest <command>`. Substitua `eas` sem prefixo por esse comando nos exemplos da documentação.
Documentação: https://docs.expo.dev/eas/index.md

## Regras

- Se as pastas `ios/` e `android/` não existirem, elas são geradas pelo processo de Geração Nativa Contínua (Continuous Native Generation). Nunca as crie nem edite manualmente; configure o comportamento nativo em `app.json` e por meio de plugins de configuração.
- O Expo Go inclui apenas os módulos nativos que já vêm com ele. Após adicionar uma biblioteca com código nativo, é necessário criar uma compilação de desenvolvimento: use `npx expo run:ios|android` localmente ou `eas build --profile development`.
- Prefira os módulos recomendados pelo Expo a bibliotecas de terceiros e confira as habilidades disponíveis antes de adicionar dependências. Documentação: https://docs.expo.dev/versions/latest/index.md
