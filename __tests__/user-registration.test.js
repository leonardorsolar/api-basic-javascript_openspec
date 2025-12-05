import request from "supertest"
import { app } from "../src/index.js"

describe("POST /users/register", () => {
    it("retorna 201 e cria usuário com sucesso", async () => {
        const response = await request(app).post("/users/register").send({
            email: "user@example.com",
            password: "senha123",
        })

        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty("id")
        expect(response.body).toHaveProperty("email", "user@example.com")
        expect(response.body).toHaveProperty("createdAt")
        expect(response.body).not.toHaveProperty("password")
    })

    it("retorna 400 quando email está faltando", async () => {
        const response = await request(app).post("/users/register").send({
            password: "senha123",
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toContain("Email")
    })

    it("retorna 400 quando senha está faltando", async () => {
        const response = await request(app).post("/users/register").send({
            email: "user2@example.com",
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toContain("Senha")
    })

    it("retorna 400 quando email tem formato inválido", async () => {
        const response = await request(app).post("/users/register").send({
            email: "emailinvalido",
            password: "senha123",
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toContain("email inválido")
    })

    it("retorna 400 quando senha é muito curta", async () => {
        const response = await request(app).post("/users/register").send({
            email: "user3@example.com",
            password: "123",
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toContain("6 caracteres")
    })

    it("retorna 409 quando email já está em uso", async () => {
        // Primeiro registro
        await request(app).post("/users/register").send({
            email: "duplicate@example.com",
            password: "senha123",
        })

        // Tentativa de registro duplicado
        const response = await request(app).post("/users/register").send({
            email: "duplicate@example.com",
            password: "outrasenha",
        })

        expect(response.status).toBe(409)
        expect(response.body).toHaveProperty("error")
        expect(response.body.error).toContain("já está em uso")
    })

    it("gera IDs únicos para cada usuário", async () => {
        const response1 = await request(app).post("/users/register").send({
            email: "user4@example.com",
            password: "senha123",
        })

        const response2 = await request(app).post("/users/register").send({
            email: "user5@example.com",
            password: "senha123",
        })

        expect(response1.body.id).toBeDefined()
        expect(response2.body.id).toBeDefined()
        expect(response1.body.id).not.toBe(response2.body.id)
    })
})
