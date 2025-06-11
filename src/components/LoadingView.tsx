import  React from "react"
import { LoadingContainer, LoadingText } from "../styles/common"

interface LoadingViewProps {
  message?: string
}

export const LoadingView: React.FC<LoadingViewProps> = ({ message = "Loading..." }) => {
  return (
    <LoadingContainer>
      <LoadingText>{message}</LoadingText>
    </LoadingContainer>
  )
}
