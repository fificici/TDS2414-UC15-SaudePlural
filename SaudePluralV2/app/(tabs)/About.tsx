import React from 'react';
import { View, Text, TextInput, StyleSheet, Linking } from 'react-native';
import ActionButton from '../../components/basic-comp/ActionButton';
import Background from '../../components/basic-comp/Background';
import ProjectImage from '../../components/basic-comp/ProjectImage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from "expo-router";

export default function About() {

  const router = useRouter();

  function goToAbout() {
    router.push("/(tabs)/About"); 
  }
    return (
        
        <SafeAreaView style={styles.safeArea}>
            <Background>
            <View style={styles.container}>
                <ProjectImage></ProjectImage>
                <Text style={styles.title}>Os bagres são peixes de água doce conhecidos por seus “bigodes”, na verdade barbatanas sensoriais que os ajudam a explorar o ambiente. Vivem em rios, lagos e até em aquários, podendo variar muito de tamanho — desde espécies pequenas e tranquilas até gigantes que ultrapassam um metro. Adaptáveis e resistentes, os bagres desempenham um papel importante nos ecossistemas, ajudando a manter o equilíbrio ao se alimentarem de detritos e pequenos organismos.</Text>
                <ActionButton title="INICIAR" onPress={goToAbout}></ActionButton>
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
  title: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: "white",
    fontWeight: "bold",
    textShadowColor: "black",
    textShadowOffset: { width: -1, height: -1 },
    textShadowRadius: 1,
  },
  safeArea: {
    flex: 1,
  }
});
