import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const PROFILE = {
  avatar: 'https://api.dicebear.com/9.x/personas/png?seed=Jean&size=256&backgroundColor=4f46e5',
  name: 'Jean cadena',
  role: 'Desarrollador de Apps Móviles',
  bio: 'Estudiante de desarrollo móvil apasionado por crear interfaces útiles. Me gusta aprender nuevas tecnologías, resolver problemas con código limpio y construir aplicaciones que las personas usan todos los días.',
  skills: ['React Native', 'TypeScript', 'Expo'],
};

export default function App() {
  const [likes, setLikes] = useState<number>(0);
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    if (liked) {
      setLikes((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setLiked(true);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="light" />

      <View style={styles.card}>
        <Image source={{ uri: PROFILE.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{PROFILE.name}</Text>
        <Text style={styles.role}>{PROFILE.role}</Text>
        <Text style={styles.bio}>{PROFILE.bio}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tecnologías y habilidades</Text>
        <View style={styles.skillsRow}>
          {PROFILE.skills.map((skill) => (
            <View key={skill} style={styles.badge}>
              <Text style={styles.badgeText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Reacciones</Text>
        <Pressable
          onPress={toggleLike}
          style={({ pressed }) => [styles.likeButton, liked && styles.likeButtonActive, pressed && styles.likeButtonPressed]}
        >
          <Text style={[styles.likeIcon, liked && styles.likeIconActive]}>
            {liked ? '♥' : '♡'}
          </Text>
          <Text style={styles.likeLabel}>{liked ? 'Te gusta' : 'Me gusta'}</Text>
        </Pressable>
        <Text style={styles.likesCount}>
          {likes} {likes === 1 ? 'reacción' : 'reacciones'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#4f46e5',
    backgroundColor: '#334155',
  },
  name: {
    color: '#f8fafc',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 16,
    textAlign: 'center',
  },
  role: {
    color: '#818cf8',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  bio: {
    color: '#cbd5e1',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 14,
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  badge: {
    backgroundColor: '#312e81',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  badgeText: {
    color: '#c7d2fe',
    fontSize: 14,
    fontWeight: '600',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#334155',
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  likeButtonActive: {
    backgroundColor: '#1e40af',
  },
  likeButtonPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.85,
  },
  likeIcon: {
    fontSize: 20,
    color: '#94a3b8',
  },
  likeIconActive: {
    color: '#ef4444',
  },
  likeLabel: {
    color: '#e2e8f0',
    fontSize: 16,
    fontWeight: '600',
  },
  likesCount: {
    color: '#94a3b8',
    fontSize: 14,
    marginTop: 12,
  },
});