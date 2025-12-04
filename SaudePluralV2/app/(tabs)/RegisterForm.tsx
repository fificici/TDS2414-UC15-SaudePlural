import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import ActionButton from '../../components/basic-comp/ActionButton';
import Background from '../../components/basic-comp/Background';
import ProjectImage from '../../components/basic-comp/ProjectImage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from "expo-router";

export default function RegisterForm() {
  const router = useRouter(); 

    function goToLogin() {
      router.push("/(tabs)/LoginForm"); 
    }

    return (
        
        <SafeAreaView style={styles.safeArea}>
            <Background>
            <View style={styles.container}>
                <ProjectImage></ProjectImage>
                <Text style={styles.title}>CADASTRO</Text>

                <TextInput 
                    style={styles.input}
                    placeholder="Nome Completo"
                />

                <TextInput 
                    style={styles.input}
                    placeholder="Bagre Favorito"
                />

                <TextInput 
                    style={styles.input}
                    placeholder="Email"
                    keyboardType="email-address"
                />

                <TextInput 
                    style={styles.input}
                    placeholder="Senha"
                    secureTextEntry
                />

                <ActionButton title="CADASTRAR" onPress={goToLogin}></ActionButton>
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
    fontSize: 26,
    marginBottom: 15,
    textAlign: 'center',
    color: "#FF3DC4",
    fontWeight: "bold",
    textShadowColor: "black",
    textShadowOffset: { width: -1, height: -1 },
    textShadowRadius: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#FF3DC4',
    marginBottom: 10,
    padding: 12,
    borderRadius: 6,
    backgroundColor: "#ccc"
  },
  safeArea: {
    flex: 1,
  }
});
