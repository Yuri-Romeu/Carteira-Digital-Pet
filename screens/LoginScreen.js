// screens/LoginScreen.js
import React, { useState, useEffect } from 'react';
import {
     View,
     Text,
     TextInput,
     TouchableOpacity,
     StyleSheet,
     KeyboardAvoidingView,
     Platform,
} from 'react-native';
import { saveTutor, loadTutor } from '../utils/storage';

export default function LoginScreen({ navigation }) {
     const [name, setName] = useState('');

     useEffect(() => {
          (async () => {
               const t = await loadTutor();
               if (t) navigation.replace('Main');
          })();
     }, []);

     const handle = async () => {
          if (!name.trim()) return;
          await saveTutor({ name: name.trim() });
          navigation.replace('Main');
     };

     return (
          <KeyboardAvoidingView
               style={styles.container}
               behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
               <View style={styles.card}>
                    <Text style={styles.title}>Pet Digital</Text>
                    <Text style={styles.subtitle}>Organize a saúde dos seus animais</Text>

                    <TextInput
                         style={styles.input}
                         placeholder="Seu nome"
                         placeholderTextColor="#8aa48b"
                         value={name}
                         onChangeText={setName}
                    />
                    <TouchableOpacity style={styles.button} onPress={handle}>
                         <Text style={styles.btnText}>Entrar / Cadastrar</Text>
                    </TouchableOpacity>
               </View>
          </KeyboardAvoidingView>
     );
}

const styles = StyleSheet.create({
     container: {
          flex: 1,
          backgroundColor: '#eaf6ed',
          justifyContent: 'center',
          padding: 24,
          marginBottom: 100,
     },

     card: {
          backgroundColor: '#fff',
          borderRadius: 14,
          padding: 20,
          elevation: 4,
     },

     title: {
          color: '#133d20',
          fontSize: 28,
          fontWeight: '800',
     },

     subtitle: {
          color: '#4b7b59',
          marginTop: 6,
          marginBottom: 18,
     },

     input: {
          backgroundColor: '#f3fbf6',
          borderRadius: 10,
          padding: 12,
          marginBottom: 12,
          color: '#133d20',
          borderColor: '#133d2077',
          borderWidth: 1,
     },
     button: {
          backgroundColor: '#3aa05a',
          padding: 12,
          borderRadius: 10,
          alignItems: 'center',
     },

     btnText: {
          color: '#fff',
          fontWeight: '700',
     },
});
