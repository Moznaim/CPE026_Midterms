import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Animated,
  useWindowDimensions,
  TouchableWithoutFeedback,
} from 'react-native';

export default function LandingScreen({ route, navigation }) {
  const { user } = route.params;
  const { width } = useWindowDimensions();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const slideAnim = useState(new Animated.Value(-width * 0.6))[0];

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: sidebarOpen ? -width * 0.6 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* Background overlay when sidebar is open */}
      {sidebarOpen && (
        <TouchableWithoutFeedback onPress={toggleSidebar}>
          <View style={styles.overlay} />
        </TouchableWithoutFeedback>
      )}

      {/* Sidebar */}
      <Animated.View style={[styles.sidebar, { width: width * 0.6, left: slideAnim }]}>
        <Text style={styles.sidebarTitle}>Menu</Text>

        {/* Example extra space for future menu items */}
        <View style={{ flex: 1 }} />

        {/* Logout button placed neatly at the bottom */}
        <Pressable
          style={({ pressed }) => [
            styles.sidebarButton,
            pressed && { backgroundColor: '#4e745b' },
          ]}
          onPress={handleLogout}
        >
          <Text style={styles.sidebarButtonText}>Logout</Text>
        </Pressable>
      </Animated.View>

      {/* Menu Toggle Button */}
      <Pressable style={styles.menuButton} onPress={toggleSidebar}>
        <Text style={styles.menuText}>☰</Text>
      </Pressable>

      {/* Logo */}
      <Image source={require('../assets/logo.png')} style={styles.logo} />

      {/* Main Content */}
      <Text style={styles.title}>Welcome, {user.username}!</Text>
      <Text style={styles.subtitle}>Your email: {user.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 5,
  },
  menuButton: {
    position: 'absolute',
    top: 50,
    left: 25,
    backgroundColor: '#5D866C',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    zIndex: 15,
    elevation: 5,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
    borderRadius: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    color: '#5D866C',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#C2A68C',
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#5D866C',
    padding: 20,
    zIndex: 10,
    elevation: 10,
    justifyContent: 'space-between', // <-- keeps logout at bottom
  },
  sidebarTitle: {
    color: '#E6D8C3',
    fontSize: 22,
    fontWeight: 'bold',
  },
  sidebarButton: {
    backgroundColor: '#5D866C',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E6D8C3',
  },
  sidebarButtonText: {
    color: '#E6D8C3',
    textAlign: 'center',
    fontSize: 16,
  },
});
