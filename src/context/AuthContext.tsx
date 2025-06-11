import React from "react"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { AuthContextData, User } from "../types"
import { login } from "../services/api"

interface AuthProviderProps {
  children: ReactNode
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStorageData()
  }, [])

  const loadStorageData = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("@CarApp:user")
      console.log('AuthContext: Loaded user from storage:', storedUser)
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser)
        if (parsedUser.name && typeof parsedUser.name === 'object') {
          parsedUser.name = parsedUser.name.name
        }
        console.log('AuthContext: Parsed user data:', parsedUser)
        setUser(parsedUser)
      }
    } catch (error) {
      console.error("Error loading user data:", error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (username: string, password: string) => {
    try {
      console.log('AuthContext: Starting sign in process')
      const data = await login(username, password)
      console.log('AuthContext: Login response received:', data)

      if (!data || !data.user) {
        throw new Error(data?.message || "Invalid response from server")
      }

      const userData: User = {
        id: data.user.id.toString(),
        name: data.user.name,
        email: `${username}@example.com`,
        token: data.user.token
      }


      const userDataString = JSON.stringify(userData)
      await AsyncStorage.setItem("@CarApp:user", userDataString)
      
      const storedData = await AsyncStorage.getItem("@CarApp:user")
      
      setUser(userData)
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message)
      }
      throw new Error("An error occurred during sign in")
    }
  }

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem("@CarApp:user")
      setUser(null)
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message)
      }
    }
  }

  return <AuthContext.Provider value={{ user, loading, signIn, signOut }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
