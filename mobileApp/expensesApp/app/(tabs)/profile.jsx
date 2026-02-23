import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Color from '../../utils/Colors'
import Colors from '../../utils/Colors';
export default function ProfileTab() {
  return (
    <View style={styles.container}>
      
      {/* Profile Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Ritik Sharma</Text>
        <Text style={styles.email}>ritik@email.com</Text>
      </View>

      {/* Menu Options */}
      <View style={styles.menu}>
        <MenuItem title="Edit Profile" />
        <MenuItem title="Wishlist" />
        <MenuItem title="Settings" />
        <MenuItem title="Logout" isLogout />
      </View>

    </View>
  );
}

const MenuItem = ({ title, isLogout }) => (
  <TouchableOpacity style={styles.menuItem}>
    <Text style={[styles.menuText, isLogout && { color: 'red' }]}>
      {title}
    </Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: Colors.PRIMARY,
    alignItems: 'center',
    paddingVertical: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  email: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 4,
  },
  menu: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '500',
  },
});