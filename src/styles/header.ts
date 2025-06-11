import styled from "styled-components/native"

export const HeaderContainer = styled.View`
  background-color: #007bff;
  padding: 50px 20px 20px 20px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const HeaderTitle = styled.Text`
  color: white;
  font-size: 20px;
  font-weight: bold;
  flex: 1;
`

export const WelcomeText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: 600;
`

export const BackButton = styled.TouchableOpacity`
  margin-right: 15px;
`

export const BackButtonText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: 600;
`

export const ActionButton = styled.TouchableOpacity`
  background-color: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 6px;
`

export const ActionButtonText = styled.Text`
  color: white;
  font-weight: 600;
`
