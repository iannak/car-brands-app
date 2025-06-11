import  React from "react"
import { ErrorContainer, ErrorText } from "../styles/common"
import { RetryButton, RetryButtonText } from "../styles/list"

interface ErrorViewProps {
  message: string
  onRetry: () => void
}

export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => {
  return (
    <ErrorContainer>
      <ErrorText>{message}</ErrorText>
      <RetryButton onPress={onRetry}>
        <RetryButtonText>Try Again</RetryButtonText>
      </RetryButton>
    </ErrorContainer>
  )
}
