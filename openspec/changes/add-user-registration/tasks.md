# Implementation Tasks: Add User Registration

## 1. Spec Definition

-   [x] 1.1 Review and approve `specs/user-registration/spec.md`

## 2. Implementation

-   [x] 2.1 Create in-memory user storage structure in `src/index.js`
-   [x] 2.2 Implement `POST /users/register` endpoint
-   [x] 2.3 Add email validation logic
-   [x] 2.4 Add password validation logic (mínimo 6 caracteres)
-   [x] 2.5 Implement duplicate email check
-   [x] 2.6 Return user data (sem expor senha) na resposta

## 3. Testing

-   [x] 3.1 Create `__tests__/user-registration.test.js`
-   [x] 3.2 Write test: successful registration
-   [x] 3.3 Write test: missing email field
-   [x] 3.4 Write test: missing password field
-   [x] 3.5 Write test: invalid email format
-   [x] 3.6 Write test: password too short
-   [x] 3.7 Write test: duplicate email error

## 4. Validation & Documentation

-   [x] 4.1 Run `npm test` - todos os testes devem passar
-   [x] 4.2 Verify `npm run dev` funciona e aceita requisições
-   [x] 4.3 Test manual com curl/Postman
-   [x] 4.4 Update `Readme.md` com exemplos de uso da nova rota
