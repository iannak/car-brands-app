import React from "react"
import { Container, LoadingText } from "../styles/loading"

export const LoadingScreen: React.FC = () => {
  return (
    <Container>
      <LoadingText>Loading...</LoadingText>
    </Container>
  )
}
