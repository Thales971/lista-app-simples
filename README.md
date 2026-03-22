# Meu App de Lista de Músicas

Versão simples de lista com React Native + Expo.

## ✅ O que o app faz

- Exibe uma lista de músicas (Top 5).
- Cada item é clicável (mostra `alert` com o nome).
- Estilo básico com `FlatList`, `TouchableOpacity` e `Text`.

## 🎨 Estilo aplicado

- Fundo: `#ADD8E6` (azul claro).
- Cards com borda arredondada e sombra.

## 📁 Arquivos principais

- `App.js` - aplicação principal.
- `app.json` - configuração do Expo (SDK e permissão de internet).
- `package.json` - dependências e scripts.

## ▶️ Como executar

1. Entrar na pasta do app:
    ```bash
    cd meu-app
    ```
2. Instalar dependências:
    ```bash
    npm install
    ```
3. Iniciar o Expo:
    ```bash
    npm start
    ```
4. Escolher emulador/dispositivo ou web.

## 🛠️ Notas

- Se houver erro `Missing script: start`, use `cd meu-app` primeiro.
- Atualize `expo` para `~54.0.0` no `package.json` conforme ajustado.
- Se quiser usar back-end ou persistência, adicione `expo-secure-store` ou `AsyncStorage`.

## 🏆 Parabéns

Se a lista apareceu e deu para clicar, você conseguiu! 🎉
