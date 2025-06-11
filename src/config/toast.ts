import { StyleSheet, View, Text } from 'react-native'

export const toastConfig = {
  success: ({ text1, text2, ...rest }: any) => (
    <View style={styles.successContainer}>
      <View style={styles.successContent}>
        <Text style={styles.successText}>{text1}</Text>
        {text2 && <Text style={styles.successSubText}>{text2}</Text>}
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
}) 