import { NavigationContainer } from "@react-navigation/native"
import { StatusBar } from "expo-status-bar"
import Toast from 'react-native-toast-message'
import { AuthNavigator } from "./src/navigation/AuthNavigator"
import { AuthProvider } from "./src/context/AuthContext"
import { toastConfig } from "./src/config/toast"

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <AuthNavigator />
        <Toast config={toastConfig} />
      </NavigationContainer>
    </AuthProvider>
  )
}
