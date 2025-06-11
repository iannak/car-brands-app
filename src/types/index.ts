export interface User {
  id: string
  name: string
  email: string
  token?: string
}

export interface AuthContextData {
  user: User | null
  loading: boolean
  signIn: (user: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

export interface FormData {
  username: string
  password: string
}

export interface Brand {
  codigo: string
  nome: string
}

export interface Model {
  codigo: number
  nome: string
}

export interface ModelsResponse {
  modelos: Model[]
}

export type RootStackParamList = {
  SignIn: undefined
  Home: undefined
  Model: { brandId: string; brandName: string }
}
