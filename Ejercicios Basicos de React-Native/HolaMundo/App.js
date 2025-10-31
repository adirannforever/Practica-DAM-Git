import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App(){
  return (
    <View style={styles.holaMundo}>
        <Text style={styles.saludarMundo}>
          Hello World!!
        </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  holaMundo: { 
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
saludarMundo: {
  color: 'blue',
  fontSize: '98px',
}
})