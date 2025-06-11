import styled from "styled-components/native"

export const AuthContainer = styled.View`
  flex: 1;
  justify-content: center;
  padding: 20px;
  background-color: #f5f5f5;
`

export const AuthTitle = styled.Text`
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
  color: #333;
`

export const InputContainer = styled.View`
  margin-bottom: 20px;
`

export const Label = styled.Text`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
`

export const Input = styled.TextInput<{ hasError?: boolean }>`
  height: 50px;
  border-width: 1px;
  border-color: ${(props) => (props.hasError ? "#ff6b6b" : "#ddd")};
  border-radius: 8px;
  padding: 0 15px;
  font-size: 16px;
  background-color: white;
`

export const ErrorText = styled.Text`
  color: #ff6b6b;
  font-size: 14px;
  margin-top: 5px;
`

export const HintText = styled.Text`
  text-align: center;
  margin-top: 20px;
  color: #666;
  font-size: 14px;
`
