import React from "react";
import { View, Text, StyleSheet } from "react-native";


const child = ({ route }) => {
  const { imageIndex } = route.params;

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20 }}>You clicked on image #{imageIndex + 1}</Text>
    </View>
  );

}

export default child

const styles = StyleSheet.create({})