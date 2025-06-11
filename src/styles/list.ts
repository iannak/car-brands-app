import styled from "styled-components/native"

export const ListItem = styled.TouchableOpacity`
  background-color: white;
  margin: 8px 16px;
  padding: 20px;
  border-radius: 12px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`

export const ListItemView = styled.View`
  background-color: white;
  margin: 8px 16px;
  padding: 20px;
  border-radius: 12px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`

export const ItemTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: #333;
`

export const ItemSubtitle = styled.Text`
  font-size: 14px;
  color: #666;
  margin-top: 4px;
`

export const RetryButton = styled.TouchableOpacity`
  background-color: #007bff;
  padding: 12px 24px;
  border-radius: 8px;
`

export const RetryButtonText = styled.Text`
  color: white;
  font-weight: 600;
`
