import axios from "axios"
import { Brand, ModelsResponse } from "../types"

const api = axios.create({
  timeout: 10000,
})

export const fetchBrands = async (): Promise<Brand[]> => {
  const response = await api.get<Brand[]>("https://parallelum.com.br/fipe/api/v1/carros/marcas")
  return response.data
}

export const fetchModels = async (brandId: string): Promise<any[]> => {
  const response = await api.get<ModelsResponse>(
    `https://parallelum.com.br/fipe/api/v1/carros/marcas/${brandId}/modelos`,
  )
  return response.data.modelos
}

export const login = async (username: string, password: string): Promise<any> => {
  try {
    const response = await api.post("https://test-api-y04b.onrender.com/signIn", {
      user: username,
      password: password,
    })
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
    throw error
  }
}
