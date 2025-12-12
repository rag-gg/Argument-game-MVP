import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FamilyProfile } from '../types';
import { getProfile } from '../store';
import { startEpisode } from '../api';

type RootStackParamList = {
  Home: undefined;
  Onboarding: undefined;
  Episode: { initialData: any };
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
  const [profile, setProfile] = useState<FamilyProfile | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const p = await getProfile();
    if (!p) {
      navigation.replace('Onboarding');
    } else {
      setProfile(p);
    }
  };

  const handleStartEpisode = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const data = await startEpisode(profile);
      navigation.navigate('Episode', { initialData: data });
    } catch (error) {
      alert('Failed to start episode. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  if (!profile) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Peacekeeper</Text>
      <Text style={styles.subtitle}>Family: {profile.parent1} & {profile.parent2}</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardText}>Kids: {profile.kidA.name} & {profile.kidB.name}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleStartEpisode} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Start New Episode</Text>}
      </TouchableOpacity>

       <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('Onboarding')}>
        <Text style={styles.secondaryButtonText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  subtitle: { fontSize: 18, color: '#666', marginBottom: 40 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, width: '100%', marginBottom: 40, alignItems: 'center', shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardText: { fontSize: 16 },
  button: { backgroundColor: '#007AFF', padding: 20, borderRadius: 15, width: '100%', alignItems: 'center', marginBottom: 15 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  secondaryButton: { padding: 15 },
  secondaryButtonText: { color: '#007AFF', fontSize: 16 }
});
