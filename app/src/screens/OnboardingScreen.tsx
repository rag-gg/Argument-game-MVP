import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FamilyProfile, Kid } from '../types';
import { saveProfile } from '../store';

// Helper for type safety with navigation
type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
};

type OnboardingScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Onboarding'>;

interface Props {
  navigation: OnboardingScreenNavigationProp;
}

const AGE_GROUPS = ['4-6', '7-9', '10-12'] as const;

export default function OnboardingScreen({ navigation }: Props) {
  const [parent1, setParent1] = useState('');
  const [parent2, setParent2] = useState('');
  
  const [kidA, setKidA] = useState<Kid>({ name: '', ageGroup: '4-6', personality: '' });
  const [kidB, setKidB] = useState<Kid>({ name: '', ageGroup: '7-9', personality: '' });

  const handleSave = async () => {
    if (!parent1 || !parent2 || !kidA.name || !kidB.name || !kidA.personality || !kidB.personality) {
      Alert.alert('Missing Info', 'Please fill in all fields');
      return;
    }

    const profile: FamilyProfile = { parent1, parent2, kidA, kidB };
    await saveProfile(profile);
    navigation.replace('Home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Welcome to Peacekeeper</Text>
      <Text style={styles.subtitle}>Setup your family profile</Text>

      <Text style={styles.sectionHeader}>Parents</Text>
      <TextInput style={styles.input} placeholder="Parent 1 Name" value={parent1} onChangeText={setParent1} />
      <TextInput style={styles.input} placeholder="Parent 2 Name" value={parent2} onChangeText={setParent2} />

      <Text style={styles.sectionHeader}>Kid A</Text>
      <TextInput style={styles.input} placeholder="Name" value={kidA.name} onChangeText={(t) => setKidA({...kidA, name: t})} />
      <TextInput style={styles.input} placeholder="Personality (e.g., sweet, sassy)" value={kidA.personality} onChangeText={(t) => setKidA({...kidA, personality: t})} />
      <View style={styles.row}>
        {AGE_GROUPS.map(age => (
            <TouchableOpacity key={age} onPress={() => setKidA({...kidA, ageGroup: age})} style={[styles.pill, kidA.ageGroup === age && styles.pillActive]}>
                <Text style={[styles.pillText, kidA.ageGroup === age && styles.pillTextActive]}>{age}</Text>
            </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionHeader}>Kid B</Text>
      <TextInput style={styles.input} placeholder="Name" value={kidB.name} onChangeText={(t) => setKidB({...kidB, name: t})} />
      <TextInput style={styles.input} placeholder="Personality (e.g., logical, chaotic)" value={kidB.personality} onChangeText={(t) => setKidB({...kidB, personality: t})} />
      <View style={styles.row}>
        {AGE_GROUPS.map(age => (
            <TouchableOpacity key={age} onPress={() => setKidB({...kidB, ageGroup: age})} style={[styles.pill, kidB.ageGroup === age && styles.pillActive]}>
                <Text style={[styles.pillText, kidB.ageGroup === age && styles.pillTextActive]}>{age}</Text>
            </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save & Start</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 30, textAlign: 'center' },
  sectionHeader: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 10 },
  input: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 },
  pill: { padding: 10, borderRadius: 20, backgroundColor: '#eee', borderWidth: 1, borderColor: '#ddd' },
  pillActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  pillText: { color: '#333' },
  pillTextActive: { color: 'white' },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, marginTop: 30, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});
