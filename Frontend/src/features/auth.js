import api from "../api"

export const login = async (token) => {
    try {
        const {data} = await api.post("/api/auth/login", {token})
        console.log("Login successful:", data)
        return data
    } catch (error) {
        console.error("Login error:", error)
    }
}

export const logout = async () => {
    try {
        const {data} = await api.get("/api/auth/logout")
        console.log("Logout successful:", data)
        return data
    } catch (error) {
        console.error("Logout error:", error)
    }
}

export const me = async (token) => {
    try {
        const {data} = await api.get("/api/auth/me")
        console.log(data)
        return data
    } catch (error) {
        console.error(error)
    }
}
