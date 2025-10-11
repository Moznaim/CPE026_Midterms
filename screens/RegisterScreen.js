import React, { useState } from 'react';
import { View, TextInput, Text, Pressable, StyleSheet } from 'react-native';
import axios from 'axios';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = async () => {
    try {
      await axios.post('https://8ca34a2e33e4.ngrok-free.app/api/auth/register', {
        username,
        email,
        password,
      });
      setMessage('Registration successful');
      navigation.navigate('Login');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor="#4E4E4E"
        style={styles.input}
        onChangeText={setUsername}
      />
      <TextInput
        placeholder="Email"
        placeholderTextColor="#4E4E4E"
        style={styles.input}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#4E4E4E"
        style={styles.input}
        secureTextEntry
        onChangeText={setPassword}
      />

      <Pressable style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </Pressable>

      <Pressable style={styles.altButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.altText}>Go to Login</Text>
      </Pressable>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
    justifyContent: 'center',
    padding: 30,
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#5D866C',
  },
  input: {
    backgroundColor: '#C2A68C',
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    color: '#2E2E2E',
  },
  button: {
    backgroundColor: '#5D866C',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#F5F5F0',
    fontWeight: 'bold',
    fontSize: 16,
  },
  altButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  altText: {
    color: '#5D866C',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  message: {
    textAlign: 'center',
    marginTop: 20,
    color: '#E6D8C3',
    fontWeight: '600',
  },
});
