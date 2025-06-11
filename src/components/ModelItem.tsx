import React from "react"
import { ListItemView, ItemTitle, ItemSubtitle } from "../styles/list"
import { Model } from "../types"

interface ModelItemProps {
  model: Model
}

export const ModelItem: React.FC<ModelItemProps> = ({ model }) => {
  return (
    <ListItemView>
      <ItemTitle>{model.nome}</ItemTitle>
      <ItemSubtitle>Code: {model.codigo}</ItemSubtitle>
    </ListItemView>
  )
}
