# Change: Add User Registration

## Why

Expandir a API básica com funcionalidade de registro de usuário. Esta é a primeira etapa para um sistema de autenticação, permitindo usuários criarem contas antes de poderem fazer login (que será adicionado em uma mudança futura).

## What Changes

-   Nova rota `POST /users/register` para registro de usuários
-   Armazenamento de dados de usuários em memória (sem banco de dados)
-   Validação básica de email e senha
-   Resposta padronizada com dados do usuário criado

## Impact

-   Afeta spec: `user-registration` (nova)
-   Afeta código: `src/index.js` (adição de rota e lógica)
-   Afeta testes: `__tests__/user-registration.test.js` (novo arquivo)
-   **Não é breaking change** - Adiciona nova funcionalidade sem alterar rotas existentes
