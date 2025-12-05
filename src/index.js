import express from "express"

export const app = express()
const PORT = process.env.PORT ?? 3000

// Middleware para parse de JSON
app.use(express.json())

// In-memory user storage
const users = []

// Helper functions
const validateEmail = (email) => {
    if (!email) return false
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

const validatePassword = (password) => {
    if (!password) return false
    return password.length >= 6
}

const findUserByEmail = (email) => {
    return users.find((user) => user.email === email)
}

const generateUserId = () => {
    return users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1
}

// Routes
app.get("/", (req, res) => {
    res.send("API com JavaScript e Nodemon 🚀")
})

app.post("/users/register", (req, res) => {
    const { email, password } = req.body

    // Validate required fields
    if (!email) {
        return res.status(400).json({ error: "Email é obrigatório" })
    }

    if (!password) {
        return res.status(400).json({ error: "Senha é obrigatória" })
    }

    // Validate email format
    if (!validateEmail(email)) {
        return res.status(400).json({ error: "Formato de email inválido" })
    }

    // Validate password strength
    if (!validatePassword(password)) {
        return res
            .status(400)
            .json({ error: "Senha deve ter no mínimo 6 caracteres" })
    }

    // Check for duplicate email
    if (findUserByEmail(email)) {
        return res.status(409).json({ error: "Email já está em uso" })
    }

    // Create new user
    const newUser = {
        id: generateUserId(),
        email,
        password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
    }

    users.push(newUser)

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser
    res.status(201).json(userWithoutPassword)
})

if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`)
    })
}
