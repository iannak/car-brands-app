import React from "react"
import { useState } from "react"
import { Alert } from "react-native"
import { useForm } from "react-hook-form"
import Toast from 'react-native-toast-message'
import { FormInput } from "../components/FormInput"
import { AuthContainer, AuthTitle, HintText } from "../styles/auth"
import { Button, ButtonText } from "../styles/common"
import { useAuth } from "../context/AuthContext"

export const SignInScreen: React.FC = () => {
  const { signIn } = useAuth()
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<{ username: string; password: string }>({
    defaultValues: {
      username: "",
      password: "",
    },
  })

  const onSubmit = async (data: { username: string; password: string }) => {
    setLoading(true)
    try {
      await signIn(data.username, data.password)
      Toast.show({
        type: 'success',
        text1: 'Login successful!',
        text2: 'Welcome to Car Brands App',
        position: 'top',
        visibilityTime: 2000,
      })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An error occurred during sign in"
      Toast.show({
        type: 'error',
        text1: 'Login Error',
        text2: errorMessage,
        position: 'top',
        visibilityTime: 3000,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContainer>
      <AuthTitle>Car Brands App</AuthTitle>

      <FormInput
        control={control}
        name="username"
        label="Username"
        placeholder="Enter your username"
        rules={{ required: "Username is required" }}
        errors={errors}
      />

      <FormInput
        control={control}
        name="password"
        label="Password"
        placeholder="Enter your password"
        rules={{ required: "Password is required" }}
        secureTextEntry
        errors={errors}
      />

      <Button onPress={handleSubmit(onSubmit)} disabled={loading} loading={loading}>
        <ButtonText>{loading ? "Signing In..." : "Sign In"}</ButtonText>
      </Button>
    </AuthContainer>
  )
}
