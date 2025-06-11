import React from 'react'
import { StyleSheet, View, Text } from 'react-native'
import { ToastConfig } from 'react-native-toast-message'

interface ToastProps {
  text1?: string
  text2?: string
}

export const toastConfig: ToastConfig = {
  success: ({ text1, text2 }: ToastProps) => (
    <View style={styles.successContainer}>
      <View style={styles.successContent}>
        <Text style={styles.successText}>{text1}</Text>
        {text2 && <Text style={styles.successSubText}>{text2}</Text>}
      </View>
    </View>
  ),
  error: ({ text1, text2 }: ToastProps) => (
    <View style={styles.errorContainer}>
      <View style={styles.errorContent}>
        <Text style={styles.errorText}>{text1}</Text>
        {text2 && <Text style={styles.errorSubText}>{text2}</Text>}
      </View>
    </View>
  ),
}

const styles = StyleSheet.create({
  successContainer: {
    height: 60,
    width: '90%',
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successContent: {
    padding: 15,
  },
  successText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  successSubText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
  errorContainer: {
    height: 60,
    width: '90%',
    backgroundColor: '#f44336',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  errorContent: {
    padding: 15,
  },
  errorText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  errorSubText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
}) 