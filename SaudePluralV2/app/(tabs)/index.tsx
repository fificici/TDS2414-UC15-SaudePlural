import React from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProjectImage from "../../components/basic-comp/ProjectImage";
import ActionButton from "../../components/basic-comp/ActionButton";
import Background from "../../components/basic-comp/Background";

import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter(); 

  function goToLogin() {
    router.push("/(tabs)/LoginForm"); 
  }

  function goToRegister() {
    router.push("/(tabs)/RegisterForm"); 
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <Background>
        <View style={styles.container}>
          <ProjectImage />
          <ActionButton title="ENTRAR" onPress={goToLogin} />
          <ActionButton title="CADASTRAR" onPress={goToRegister} />
        </View>
      </Background>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16
  },
  safeArea: {
    flex: 1
  }
});
