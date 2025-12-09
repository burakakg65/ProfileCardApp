import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADII, FONTS } from '../theme';

// Profil fotoğrafı
const profileImage = require('../assets/images/profile.jpg'); 
// Kendi görselin varsa dosya adını değiştir

export default function ProfileScreen() {
  const [theme, setTheme] = useState('light');
  const currentTheme = COLORS[theme];

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, { backgroundColor: currentTheme.bg }]}>

      {/* Tema Değiştirme */}
      <Pressable onPress={toggleTheme} style={styles.themeToggle}>
        <Ionicons
          name={theme === 'light' ? 'moon' : 'sunny'}
          size={28}
          color={currentTheme.text}
        />
      </Pressable>

      {/* Profil Kartı */}
      <View style={[styles.card, { backgroundColor: currentTheme.card }]}>

        {/* Profil Fotoğrafı */}
        <View style={styles.imageContainer}>
          <Image source={profileImage} style={styles.profileImage} />
        </View>

        {/* İsim */}
        <Text style={[styles.name, { color: currentTheme.text }]}>
          M.Burak Akgümüş
        </Text>

        {/* Rol */}
        <Text style={[styles.role, { color: currentTheme.text }]}>
          Computer Engineer 
        </Text>

        {/* Beğen Butonu */}
        <Pressable
          style={({ pressed }) => [
            styles.likeButton,
            { backgroundColor: pressed ? '#e63946' : '#ff6b6b' }
          ]}
          onPress={() => console.log('Profil Beğenildi!')}
        >
          <Ionicons name="heart" size={24} color="#fff" />
          <Text style={styles.likeText}>Beğen</Text>
        </Pressable>

        {/* Bio Metni */}
        <Text style={[styles.bio, { color: currentTheme.text }]}>
          Merhaba, ben bir mobil geliştiricisiyim. React Native, modern UI/UX tasarımları 
          ve mobil uygulama geliştirme konularıyla ilgileniyorum.
        </Text>

        {/* Bilgi Satırları */}
        <View style={styles.infoRow}>
          <Ionicons name="location" size={20} color={currentTheme.text} />
          <Text style={[styles.infoText, { color: currentTheme.text }]}>
            İstanbul, Türkiye
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="briefcase" size={20} color={currentTheme.text} />
          <Text style={[styles.infoText, { color: currentTheme.text }]}>
            Computer Engineer – Frontend
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="mail" size={20} color={currentTheme.text} />
          <Text style={[styles.infoText, { color: currentTheme.text }]}>
            burak.akg00@gmail.com
          </Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  themeToggle: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: SPACING.sm,
  },

  card: {
    width: '85%',
    borderRadius: RADII.md,
    alignItems: 'center',
    padding: SPACING.xl,

    // iOS gölge
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },

    // Android gölge
    elevation: 6,
  },

  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
    marginTop: -80,
    marginBottom: 10,

    // gölge
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },

  profileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },

  name: {
    fontFamily: FONTS.bold,
    fontSize: 24,
    marginTop: SPACING.md,
  },

  role: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    marginTop: SPACING.xs,
    opacity: 0.7,
  },

  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: 50,
    marginTop: SPACING.md,
  },

  likeText: {
    color: '#fff',
    fontFamily: FONTS.bold,
    fontSize: 16,
    marginLeft: SPACING.sm,
  },

  bio: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: SPACING.md,
    opacity: 0.8,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },

  infoText: {
    marginLeft: SPACING.sm,
    fontFamily: FONTS.regular,
    fontSize: 14,
  },
});
