import React from "react"
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from "react-native"

type ActionButtonProps = {
  title: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
};

export default function ActionButton({ title, onPress, textStyle }: ActionButtonProps) {
  return (
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={[styles.text, textStyle]}>{title}</Text>
      </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#FF3DC4",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    width: 200,
    marginBottom: 10
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
