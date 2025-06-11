import styled from "styled-components/native"

export const Container = styled.View`
  flex: 1;
  background-color: #f5f5f5;
`

export const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin: 20px 0;
  color: #333;
`

export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export const LoadingText = styled.Text`
  font-size: 16px;
  color: #666;
`

export const ErrorContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 20px;
`

export const ErrorText = styled.Text`
  font-size: 16px;
  color: #ff6b6b;
  text-align: center;
  margin-bottom: 20px;
`

export const Button = styled.TouchableOpacity<{ loading?: boolean }>`
  height: 50px;
  background-color: ${(props) => (props.loading ? "#ccc" : "#007bff")};
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
`

export const ButtonText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: 600;
`
