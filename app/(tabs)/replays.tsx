import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// Video removido - não funciona completamente no Expo Go
// import { Video, ResizeMode } from 'expo-av';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface Replay {
  id: string;
  title: string;
  date: Date;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  views: number;
}

export default function ReplaysScreen() {
  const [selectedVideo, setSelectedVideo] = useState<Replay | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Mock de vídeos - Em produção, viria de uma API
  const replays: Replay[] = [
    {
      id: '1',
      title: 'Gol de Placa - Final',
      date: new Date(2025, 10, 25),
      thumbnail: 'https://picsum.photos/400/300?random=1',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      duration: '2:34',
      views: 156,
    },
    {
      id: '2',
      title: 'Defesa Impossível',
      date: new Date(2025, 10, 24),
      thumbnail: 'https://picsum.photos/400/300?random=2',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      duration: '1:45',
      views: 203,
    },
    {
      id: '3',
      title: 'Jogada Ensaiada',
      date: new Date(2025, 10, 23),
      thumbnail: 'https://picsum.photos/400/300?random=3',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      duration: '0:58',
      views: 89,
    },
    {
      id: '4',
      title: 'Racha de Sábado',
      date: new Date(2025, 10, 22),
      thumbnail: 'https://picsum.photos/400/300?random=4',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
      duration: '3:12',
      views: 342,
    },
    {
      id: '5',
      title: 'Hat-trick Incrível',
      date: new Date(2025, 10, 20),
      thumbnail: 'https://picsum.photos/400/300?random=5',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
      duration: '2:15',
      views: 421,
    },
    {
      id: '6',
      title: 'Melhores Momentos',
      date: new Date(2025, 10, 18),
      thumbnail: 'https://picsum.photos/400/300?random=6',
      videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
      duration: '4:30',
      views: 567,
    },
  ];

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
    });
  };

  const handleVideoPress = (replay: Replay) => {
    setSelectedVideo(replay);
    setModalVisible(true);
  };

  const closeVideo = () => {
    setModalVisible(false);
    setSelectedVideo(null);
  };

  const renderReplayCard = ({ item }: { item: Replay }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleVideoPress(item)}
      activeOpacity={0.8}
    >
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.playOverlay}>
          <View style={styles.playButton}>
            <Ionicons name="play" size={32} color="#FFF" />
          </View>
        </View>
        <View style={styles.durationBadge}>
          <Text style={styles.durationText}>{item.duration}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.cardInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={14} color="#666" />
            <Text style={styles.infoText}>{formatDate(item.date)}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="eye-outline" size={14} color="#666" />
            <Text style={styles.infoText}>{item.views}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={replays}
        renderItem={renderReplayCard}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="videocam-outline" size={80} color="#CCC" />
            <Text style={styles.emptyText}>Nenhum replay disponível</Text>
            <Text style={styles.emptySubtext}>
              Os vídeos das partidas aparecerão aqui
            </Text>
          </View>
        }
      />

      {/* Video Player Modal */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={false}
        onRequestClose={closeVideo}
      >
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={closeVideo}>
            <Ionicons name="close" size={32} color="#FFF" />
          </TouchableOpacity>

          {/* Video Player */}
          {selectedVideo && (
            <View style={styles.videoContainer}>
              <View style={styles.videoPlaceholder}>
                <Ionicons name="play-circle" size={80} color="#FFF" />
                <Text style={styles.videoPlaceholderText}>
                  Reprodução de vídeo disponível apenas no build standalone
                </Text>
                <Text style={styles.videoPlaceholderSubtext}>
                  Use "expo build" ou "eas build" para habilitar vídeos
                </Text>
              </View>

              {/* Video Info */}
              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle}>{selectedVideo.title}</Text>
                <View style={styles.videoStats}>
                  <View style={styles.statItem}>
                    <Ionicons name="calendar" size={18} color="#FFF" />
                    <Text style={styles.statText}>
                      {formatDate(selectedVideo.date)}
                    </Text>
                  </View>
                  <View style={styles.statItem}>
                    <Ionicons name="eye" size={18} color="#FFF" />
                    <Text style={styles.statText}>
                      {selectedVideo.views} visualizações
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}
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
  columnWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
    height: 120,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E0E0E0',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0,200,83,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  durationText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    height: 36,
  },
  cardInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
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
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 22,
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 40,
  },
  videoPlaceholderText: {
    color: '#FFF',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
    fontWeight: '600',
  },
  videoPlaceholderSubtext: {
    color: '#999',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  videoInfo: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  videoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 12,
  },
  videoStats: {
    flexDirection: 'row',
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#FFF',
  },
});