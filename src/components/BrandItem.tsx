import React from "react"
import { ListItem, ItemTitle } from "../styles/list"
import { Brand } from "../types"

interface BrandItemProps {
  brand: Brand
  onPress: (brand: Brand) => void
}

export const BrandItem: React.FC<BrandItemProps> = ({ brand, onPress }) => {
  return (
    <ListItem onPress={() => onPress(brand)}>
      <ItemTitle>{brand.nome}</ItemTitle>
    </ListItem>
  )
}
