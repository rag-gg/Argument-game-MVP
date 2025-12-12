import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { EpisodeResponse, Message } from '../types';
import { chooseOption } from '../api';

type RootStackParamList = {
  Episode: { initialData: EpisodeResponse };
  Results: { data: EpisodeResponse };
};

type EpisodeScreenRouteProp = RouteProp<RootStackParamList, 'Episode'>;
type EpisodeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Episode'>;

interface Props {
  route: EpisodeScreenRouteProp;
  navigation: EpisodeScreenNavigationProp;
}

export default function EpisodeScreen({ route, navigation }: Props) {
  const [data, setData] = useState<EpisodeResponse>(route.params.initialData);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<Message[]>(route.params.initialData.messages);

  const handleChoice = async (choiceId: string) => {
    setLoading(true);
    try {
      const response = await chooseOption(data.episodeId, choiceId, data.turn, history);
      
      // Update local state
      const newHistory = [...history, ...response.messages];
      setHistory(newHistory);
      setData(response);

      if (response.end) {
        navigation.replace('Results', { data: response });
      }
    } catch (error) {
      alert('Error fetching next turn');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{data.title}</Text>
        <Text style={styles.turnIndicator}>Turn {data.turn}/6</Text>
      </View>

      <ScrollView style={styles.chatContainer} contentContainerStyle={styles.chatContent}>
        {history.map((msg, idx) => (
          <View key={idx} style={[
            styles.bubble, 
            msg.speaker.includes('KID') ? styles.kidBubble : 
            msg.speaker.includes('PARENT') ? styles.parentBubble : styles.narratorBubble,
            msg.speaker.includes('KID_B') && styles.kidBBubble
          ]}>
            <View style={styles.bubbleHeader}>
                <Text style={styles.speaker}>{msg.speaker.replace('_', ' ')}</Text>
                {msg.emotion && <Text style={styles.emotion}>{msg.emotion}</Text>}
            </View>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.choicesContainer}>
        {loading ? (
            <ActivityIndicator size="large" color="#007AFF" />
        ) : (
            data.choices.map(choice => (
            <TouchableOpacity key={choice.id} style={styles.choiceButton} onPress={() => handleChoice(choice.id)}>
                <Text style={styles.choiceLabel}>{choice.label}</Text>
                <Text style={styles.choiceIntent}>{choice.intent.replace('_', ' ')}</Text>
            </TouchableOpacity>
            ))
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  header: { padding: 15, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#ddd', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  turnIndicator: { fontSize: 12, color: '#666' },
  chatContainer: { flex: 1 },
  chatContent: { padding: 15, paddingBottom: 20 },
  bubble: { padding: 12, borderRadius: 15, marginBottom: 10, maxWidth: '85%' },
  kidBubble: { backgroundColor: '#E3F2FD', alignSelf: 'flex-start' },
  kidBBubble: { backgroundColor: '#E1BEE7', alignSelf: 'flex-start' }, // Different color for Kid B
  parentBubble: { backgroundColor: '#DCF8C6', alignSelf: 'flex-end' },
  narratorBubble: { backgroundColor: '#FFF9C4', alignSelf: 'center', width: '100%' },
  bubbleHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  speaker: { fontSize: 10, fontWeight: 'bold', opacity: 0.7 },
  emotion: { fontSize: 10, fontStyle: 'italic', opacity: 0.7 },
  messageText: { fontSize: 16, lineHeight: 22 },
  choicesContainer: { padding: 15, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#ddd' },
  choiceButton: { backgroundColor: 'white', borderWidth: 2, borderColor: '#007AFF', padding: 12, borderRadius: 10, marginBottom: 8 },
  choiceLabel: { fontSize: 16, fontWeight: '600', color: '#007AFF', marginBottom: 2 },
  choiceIntent: { fontSize: 10, color: '#999', textTransform: 'uppercase' }
});
