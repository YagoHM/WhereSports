import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

interface Resenha {
  id: string;
  title: string;
  description: string;
  location: string;
  date: Date;
  participants: number;
  confirmed: boolean;
}

export default function HomeScreen() {
  const [resenhas, setResenhas] = useState<Resenha[]>([
    {
      id: '1',
      title: 'Racha no Campo do Bosque',
      description: 'Futebol 7x7, galera animada!',
      location: 'Campo do Bosque',
      date: new Date(2025, 10, 28, 18, 0),
      participants: 12,
      confirmed: false,
    },
    {
      id: '2',
      title: 'Pelada de Sábado',
      description: 'Futebol society, times mistos',
      location: 'Arena Sport Center',
      date: new Date(2025, 10, 30, 15, 0),
      participants: 8,
      confirmed: true,
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [newResenha, setNewResenha] = useState({
    title: '',
    description: '',
    location: '',
    date: new Date(),
  });

  const handleCreateResenha = () => {
    if (!newResenha.title.trim() || !newResenha.location.trim()) {
      Alert.alert('Erro', 'Preencha pelo menos o título e o local');
      return;
    }

    const resenha: Resenha = {
      id: Date.now().toString(),
      title: newResenha.title,
      description: newResenha.description,
      location: newResenha.location,
      date: newResenha.date,
      participants: 1,
      confirmed: true,
    };

    setResenhas([resenha, ...resenhas]);
    setModalVisible(false);
    setNewResenha({
      title: '',
      description: '',
      location: '',
      date: new Date(),
    });
    Alert.alert('Sucesso', 'Resenha criada com sucesso!');
  };

  const handleConfirmPresence = (id: string) => {
    setResenhas(
      resenhas.map((r) =>
        r.id === id
          ? {
              ...r,
              confirmed: !r.confirmed,
              participants: r.confirmed ? r.participants - 1 : r.participants + 1,
            }
          : r
      )
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderResenhaCard = ({ item }: { item: Resenha }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleContainer}>
          <Ionicons name="football" size={24} color="#00C853" />
          <Text style={styles.cardTitle}>{item.title}</Text>
        </View>
        <View style={styles.participantsContainer}>
          <Ionicons name="people" size={18} color="#666" />
          <Text style={styles.participantsText}>{item.participants}</Text>
        </View>
      </View>

      {item.description ? (
        <Text style={styles.cardDescription}>{item.description}</Text>
      ) : null}

      <View style={styles.cardDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={18} color="#666" />
          <Text style={styles.detailText}>{item.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="calendar" size={18} color="#666" />
          <Text style={styles.detailText}>{formatDate(item.date)}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="time" size={18} color="#666" />
          <Text style={styles.detailText}>{formatTime(item.date)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.confirmButton,
          item.confirmed && styles.confirmButtonActive,
        ]}
        onPress={() => handleConfirmPresence(item.id)}
      >
        <Ionicons
          name={item.confirmed ? 'checkmark-circle' : 'checkmark-circle-outline'}
          size={20}
          color="#FFF"
        />
        <Text style={styles.confirmButtonText}>
          {item.confirmed ? 'Presença Confirmada' : 'Confirmar Presença'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={resenhas}
        renderItem={renderResenhaCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="football-outline" size={80} color="#CCC" />
            <Text style={styles.emptyText}>Nenhuma resenha ainda</Text>
            <Text style={styles.emptySubtext}>
              Clique no botão + para criar uma
            </Text>
          </View>
        }
      />

      {/* FAB Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="add" size={32} color="#FFF" />
      </TouchableOpacity>

      {/* Create Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nova Resenha</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={28} color="#333" />
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.modalInput}
              placeholder="Título da partida *"
              value={newResenha.title}
              onChangeText={(text) =>
                setNewResenha({ ...newResenha, title: text })
              }
            />

            <TextInput
              style={[styles.modalInput, styles.modalTextArea]}
              placeholder="Descrição"
              value={newResenha.description}
              onChangeText={(text) =>
                setNewResenha({ ...newResenha, description: text })
              }
              multiline
              numberOfLines={3}
            />

            <TextInput
              style={styles.modalInput}
              placeholder="Local *"
              value={newResenha.location}
              onChangeText={(text) =>
                setNewResenha({ ...newResenha, location: text })
              }
            />

            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar" size={20} color="#666" />
              <Text style={styles.dateButtonText}>
                {formatDate(newResenha.date)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setShowTimePicker(true)}
            >
              <Ionicons name="time" size={20} color="#666" />
              <Text style={styles.dateButtonText}>
                {formatTime(newResenha.date)}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={newResenha.date}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (selectedDate) {
                    setNewResenha({ ...newResenha, date: selectedDate });
                  }
                }}
              />
            )}

            {showTimePicker && (
              <DateTimePicker
                value={newResenha.date}
                mode="time"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowTimePicker(Platform.OS === 'ios');
                  if (selectedDate) {
                    setNewResenha({ ...newResenha, date: selectedDate });
                  }
                }}
              />
            )}

            <TouchableOpacity
              style={styles.createButton}
              onPress={handleCreateResenha}
            >
              <Text style={styles.createButtonText}>Criar Resenha</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 8,
    flex: 1,
  },
  participantsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  participantsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginLeft: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  cardDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  confirmButton: {
    backgroundColor: '#00C853',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  confirmButtonActive: {
    backgroundColor: '#1B5E20',
  },
  confirmButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#BBB',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00C853',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  modalInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  modalTextArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  createButton: {
    backgroundColor: '#00C853',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  createButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
});