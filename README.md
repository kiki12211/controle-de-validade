# Controle de Validade - MercadoPro

Projeto React + TypeScript + Vite preparado para publicação como site estático na Cloudflare Pages.

## Publicar na Cloudflare Pages

1. Envie todos os arquivos e pastas deste projeto para a raiz do repositório GitHub `controle-de-validade`.
2. Na Cloudflare, entre em **Workers e Pages** e escolha **Criar aplicação** > **Pages** > **Conectar ao Git**.
3. Selecione o repositório `controle-de-validade`.
4. Configure:
   - Framework: **Vite**
   - Comando de compilação: `npm run build`
   - Diretório de saída: `dist`
5. Clique em **Salvar e implantar**.

## Executar no computador

Instale Node.js e execute:

```bash
npm install
npm run dev
```

## Observação sobre os dados

Os produtos cadastrados são salvos no armazenamento local do navegador (localStorage). Isso mantém os dados nesse navegador e nesse dispositivo. Ainda não existe banco de dados compartilhado entre usuários ou dispositivos.
