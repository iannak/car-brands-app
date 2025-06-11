import  React from "react"
import { useNavigation } from "@react-navigation/native"
import {
  HeaderContainer,
  WelcomeText,
  ActionButton,
  ActionButtonText,
  BackButton,
  BackButtonText,
  HeaderTitle,
} from "../styles/header"

interface HeaderProps {
  title?: string
  userName?: string
  showBack?: boolean
  showLogout?: boolean
  onLogout?: () => void
}

export const Header: React.FC<HeaderProps> = ({ title, userName, showBack = false, showLogout = false, onLogout }) => {
  const navigation = useNavigation()

  return (
    <HeaderContainer>
      {showBack && (
        <BackButton onPress={() => navigation.goBack()}>
          <BackButtonText>← Back</BackButtonText>
        </BackButton>
      )}

      {userName ? <WelcomeText>Welcome, {userName}!</WelcomeText> : <HeaderTitle>{title}</HeaderTitle>}

      {showLogout && (
        <ActionButton onPress={onLogout}>
          <ActionButtonText>Logout</ActionButtonText>
        </ActionButton>
      )}
    </HeaderContainer>
  )
}
