import React from "react"
import { useEffect, useState } from "react"
import { FlatList } from "react-native"
import { useRoute, type RouteProp } from "@react-navigation/native"
import { Header } from "../components/Header"
import { ModelItem } from "../components/ModelItem"
import { LoadingView } from "../components/LoadingView"
import { ErrorView } from "../components/ErrorView"
import { Container, Title } from "../styles/common"
import { fetchModels } from "../services/api"
import { Model, RootStackParamList } from "../types"

type ModelScreenRouteProp = RouteProp<RootStackParamList, "Model">

export const ModelScreen: React.FC = () => {
  const route = useRoute<ModelScreenRouteProp>()
  const { brandId, brandName } = route.params

  const [models, setModels] = useState<Model[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadModels()
  }, [brandId])

  const loadModels = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchModels(brandId)
      setModels(data)
    } catch (error) {
      setError("Failed to load car models. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Container>
        <Header title={brandName} showBack />
        <LoadingView message="Loading models..." />
      </Container>
    )
  }

  if (error) {
    return (
      <Container>
        <Header title={brandName} showBack />
        <ErrorView message={error} onRetry={loadModels} />
      </Container>
    )
  }

  return (
    <Container>
      <Header title={brandName} showBack />

      <Title>Models ({models.length})</Title>

      <FlatList
        data={models}
        renderItem={({ item }) => <ModelItem model={item} />}
        keyExtractor={(item) => item.codigo.toString()}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  )
}
