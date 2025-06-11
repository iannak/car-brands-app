import React from "react"
import { useEffect, useState } from "react"
import { FlatList, Alert } from "react-native"
import { useNavigation } from "@react-navigation/native"
import type { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { Header } from "../components/Header"
import { BrandItem } from "../components/BrandItem"
import { LoadingView } from "../components/LoadingView"
import { ErrorView } from "../components/ErrorView"
import { Container, Title } from "../styles/common"
import { Brand, RootStackParamList } from "../types"
import { useAuth } from "../context/AuthContext"
import { fetchBrands } from "../services/api"

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, "Home">

export const HomeScreen: React.FC = () => {
  const { user, signOut } = useAuth()
  const navigation = useNavigation<HomeScreenNavigationProp>()
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadBrands()
  }, [user])

  const loadBrands = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchBrands()
      setBrands(data)
    } catch (error) {
      setError("Failed to load car brands. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleBrandPress = (brand: Brand) => {
    navigation.navigate("Model", {
      brandId: brand.codigo,
      brandName: brand.nome,
    })
  }

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: signOut, style: "destructive" },
    ])
  }

  if (loading) {
    return (
      <Container>
        <Header userName={user?.name || ""} showLogout onLogout={handleLogout} />
        <LoadingView message="Loading car brands..." />
      </Container>
    )
  }

  if (error) {
    return (
      <Container>
        <Header userName={user?.name || ""} showLogout onLogout={handleLogout} />
        <ErrorView message={error} onRetry={loadBrands} />
      </Container>
    )
  }

  return (
    <Container>
      <Header userName={user?.name || ""} showLogout onLogout={handleLogout} />

      <Title>Car Brands</Title>

      <FlatList
        data={brands}
        renderItem={({ item }) => <BrandItem brand={item} onPress={handleBrandPress} />}
        keyExtractor={(item) => item.codigo}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  )
}
