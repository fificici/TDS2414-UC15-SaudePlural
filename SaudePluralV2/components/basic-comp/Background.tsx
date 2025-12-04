import React from "react"
import { ImageBackground, StyleSheet } from "react-native"

type BackgroundProps = {
  children: React.ReactNode
};

export default function Background({ children }: BackgroundProps) {
  return (
    <ImageBackground
      source={require("../../assets/images/FundoSaude.png")}
      style={styles.background}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
})
