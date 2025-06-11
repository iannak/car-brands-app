import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { LoadingView } from "../components/LoadingView"
import { Container } from "../styles/common"
import { RootStackParamList } from "../types"
import { useAuth } from "../context/AuthContext"
import { HomeScreen } from "../screens/HomeScreen"
import { ModelScreen } from "../screens/ModelScreen"
import { SignInScreen } from "../screens/SignInScreen"

const Stack = createNativeStackNavigator<RootStackParamList>()

export const AuthNavigator: React.FC = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <Container>
        <LoadingView />
      </Container>
    )
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Model" component={ModelScreen} />
        </>
      ) : (
        <Stack.Screen name="SignIn" component={SignInScreen} />
      )}
    </Stack.Navigator>
  )
}
