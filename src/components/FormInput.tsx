import  React from "react"
import { Controller } from "react-hook-form"
import { InputContainer, Label, Input, ErrorText } from "../styles/auth"

interface FormInputProps {
  control: any
  name: string
  label: string
  placeholder: string
  rules?: Record<string, any>
  secureTextEntry?: boolean
  autoCapitalize?: "none" | "sentences" | "words" | "characters"
  errors: Record<string, any>
}

export const FormInput: React.FC<FormInputProps> = ({
  control,
  name,
  label,
  placeholder,
  rules,
  secureTextEntry = false,
  autoCapitalize = "none",
  errors,
}) => {
  return (
    <InputContainer>
      <Label>{label}</Label>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            placeholder={placeholder}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            hasError={!!errors[name]}
            secureTextEntry={secureTextEntry}
            autoCapitalize={autoCapitalize}
          />
        )}
      />
      {errors[name] && <ErrorText>{errors[name].message}</ErrorText>}
    </InputContainer>
  )
}
