import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Player {
  position: number;
  name: string;
  matchesPlayed: number;
}

export default function RankingScreen() {
  const players: Player[] = [
    { position: 1, name: 'Carlos Silva', matchesPlayed: 45 },
    { position: 2, name: 'João Santos', matchesPlayed: 43 },
    { position: 3, name: 'Pedro Oliveira', matchesPlayed: 41 },
    { position: 4, name: 'Lucas Almeida', matchesPlayed: 38 },
    { position: 5, name: 'Rafael Costa', matchesPlayed: 36 },
    { position: 6, name: 'Matheus Lima', matchesPlayed: 34 },
    { position: 7, name: 'Gabriel Souza', matchesPlayed: 32 },
    { position: 8, name: 'Bruno Pereira', matchesPlayed: 30 },
    { position: 9, name: 'Fernando Dias', matchesPlayed: 28 },
    { position: 10, name: 'Ricardo Ferreira', matchesPlayed: 26 },
    { position: 11, name: 'Thiago Martins', matchesPlayed: 24 },
    { position: 12, name: 'André Rodrigues', matchesPlayed: 22 },
    { position: 13, name: 'Marcelo Gomes', matchesPlayed: 20 },
    { position: 14, name: 'Felipe Barbosa', matchesPlayed: 18 },
    { position: 15, name: 'Gustavo Cardoso', matchesPlayed: 16 },
    { position: 16, name: 'Vinícius Rocha', matchesPlayed: 14 },
    { position: 17, name: 'Leonardo Nunes', matchesPlayed: 12 },
    { position: 18, name: 'Diego Teixeira', matchesPlayed: 10 },
    { position: 19, name: 'Rodrigo Mendes', matchesPlayed: 8 },
    { position: 20, name: 'Júlio Carvalho', matchesPlayed: 6 },
  ];

  const getPositionStyle = (position: number) => {
    if (position >= 1 && position <= 3) {
      return styles.diamondText;
    } else if (position === 4 || position === 5) {
      return styles.goldText;
    } else if (position >= 6 && position <= 10) {
      return styles.blueText;
    }
    return styles.blackText;
  };

  const getPositionIcon = (position: number) => {
    if (position === 1) {
      return <Ionicons name="trophy" size={24} color="#FFD700" />;
    } else if (position === 2) {
      return <Ionicons name="medal" size={24} color="#C0C0C0" />;
    } else if (position === 3) {
      return <Ionicons name="medal" size={24} color="#CD7F32" />;
    }
    return null;
  };

  const renderPlayerRow = (player: Player) => {
    const isTopThree = player.position >= 1 && player.position <= 3;
    const isDiamond = player.position >= 1 && player.position <= 3;

    return (
      <View
        key={player.position}
        style={[
          styles.row,
          isTopThree && styles.topThreeRow,
        ]}
      >
        <View style={styles.positionContainer}>
          {isDiamond ? (
            <LinearGradient
              colors={['#00FFFF', '#FFFFFF', '#E0E0E0', '#00FFFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.diamondGradient}
            >
              <Text style={styles.diamondPositionText}>
                {player.position}°
              </Text>
            </LinearGradient>
          ) : (
            <Text style={[styles.position, getPositionStyle(player.position)]}>
              {player.position}°
            </Text>
          )}
        </View>

        <View style={styles.iconContainer}>
          {getPositionIcon(player.position)}
        </View>

        <Text
          style={[
            styles.name,
            getPositionStyle(player.position),
            isTopThree && styles.topThreeName,
          ]}
          numberOfLines={1}
        >
          {player.name}
        </Text>

        <Text style={[styles.matches, getPositionStyle(player.position)]}>
          {player.matchesPlayed}
        </Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="trophy" size={40} color="#FFD700" />
          <Text style={styles.headerTitle}>Classificação Geral</Text>
          <Text style={styles.headerSubtitle}>
            Rankings baseados em partidas jogadas
          </Text>
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#00FFFF' }]} />
            <Text style={styles.legendText}>1º-3º Diamante</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#FFD700' }]} />
            <Text style={styles.legendText}>4º-5º Ouro</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#0066FF' }]} />
            <Text style={styles.legendText}>6º-10º Azul</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#000' }]} />
            <Text style={styles.legendText}>11º-20º Preto</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, styles.positionHeader]}>
              Pos.
            </Text>
            <Text style={[styles.tableHeaderText, styles.iconHeader]} />
            <Text style={[styles.tableHeaderText, styles.nameHeader]}>
              Jogador
            </Text>
            <Text style={[styles.tableHeaderText, styles.matchesHeader]}>
              Partidas
            </Text>
          </View>

          {players.map((player) => renderPlayerRow(player))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '48%',
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  table: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#00C853',
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  tableHeaderText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  positionHeader: {
    width: 60,
  },
  iconHeader: {
    width: 40,
  },
  nameHeader: {
    flex: 1,
  },
  matchesHeader: {
    width: 70,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  topThreeRow: {
    backgroundColor: '#FFFEF5',
  },
  positionContainer: {
    width: 60,
  },
  position: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  diamondGradient: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  diamondPositionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  topThreeName: {
    fontWeight: 'bold',
  },
  matches: {
    width: 70,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  diamondText: {
    color: '#00CED1',
    textShadowColor: '#FFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 2,
  },
  goldText: {
    color: '#FFD700',
  },
  blueText: {
    color: '#0066FF',
  },
  blackText: {
    color: '#000',
  },
});