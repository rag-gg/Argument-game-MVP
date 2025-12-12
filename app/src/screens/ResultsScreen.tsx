import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { EpisodeResponse } from '../types';

type RootStackParamList = {
  Results: { data: EpisodeResponse };
  Home: undefined;
};

type ResultsScreenRouteProp = RouteProp<RootStackParamList, 'Results'>;
type ResultsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Results'>;

interface Props {
  route: ResultsScreenRouteProp;
  navigation: ResultsScreenNavigationProp;
}

export default function ResultsScreen({ route, navigation }: Props) {
  const { score, title } = route.params.data;

  if (!score) return null;

  const handleShare = async () => {
    try {
        const message = `Peacekeeper Episode: ${title}\n\nScores:\nEmpathy: ${score.empathy}\nFairness: ${score.fairness}\nTeamwork: ${score.teamwork}\nConsistency: ${score.consistency}\n\n"${score.summary}"\n\nPlay Peacekeeper!`;
        await Share.share({
            message,
        });
    } catch (error) {
        alert(error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Episode Complete!</Text>
      
      <View style={styles.scoreCard}>
        <Text style={styles.scoreTitle}>Parenting Score</Text>
        <View style={styles.scoreRow}>
            <Text style={styles.scoreLabel}>Empathy</Text>
            <Text style={styles.scoreValue}>{score.empathy}</Text>
        </View>
        <View style={styles.scoreRow}>
            <Text style={styles.scoreLabel}>Fairness</Text>
            <Text style={styles.scoreValue}>{score.fairness}</Text>
        </View>
        <View style={styles.scoreRow}>
            <Text style={styles.scoreLabel}>Consistency</Text>
            <Text style={styles.scoreValue}>{score.consistency}</Text>
        </View>
        <View style={styles.scoreRow}>
            <Text style={styles.scoreLabel}>Teamwork</Text>
            <Text style={styles.scoreValue}>{score.teamwork}</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>{score.summary}</Text>
      </View>

      <Text style={styles.sectionHeader}>Funniest Lines</Text>
      {score.funniestLines.map((line, i) => (
          <Text key={i} style={styles.funnyLine}>"{line}"</Text>
      ))}

      <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
        <Text style={styles.shareButtonText}>Share Results</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.homeButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  scoreCard: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 20 },
  scoreTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  scoreLabel: { fontSize: 16, color: '#555' },
  scoreValue: { fontSize: 18, fontWeight: 'bold', color: '#007AFF' },
  summaryCard: { backgroundColor: '#E3F2FD', padding: 20, borderRadius: 15, marginBottom: 20 },
  summaryText: { fontSize: 16, fontStyle: 'italic', lineHeight: 24, textAlign: 'center', color: '#0D47A1' },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, marginTop: 10 },
  funnyLine: { fontSize: 16, marginBottom: 5, paddingLeft: 10, borderLeftWidth: 3, borderLeftColor: '#FFD700' },
  shareButton: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, marginTop: 30, alignItems: 'center' },
  shareButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  homeButton: { marginTop: 15, alignItems: 'center', padding: 15 },
  homeButtonText: { color: '#666', fontSize: 16 }
});
