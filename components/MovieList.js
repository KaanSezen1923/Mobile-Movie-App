import React from 'react';
import { FlatList, View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function MovieList({ movies }) {
  if (!movies || movies.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>🎬 Gösterilecek film yok</Text>
      </View>
    );
  }

  const handleTrailerPress = (url) => {
    if (url) {
      Linking.openURL(url);
    } else {
      alert('Fragman bulunamadı 🎥');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{
                uri: item.poster_path
                  ? item.poster_path.startsWith('http')
                    ? item.poster_path
                    : `https://image.tmdb.org/t/p/w500${item.poster_path}`
                  : 'https://via.placeholder.com/100x150?text=No+Image',
              }}
              style={styles.cardImage}
            />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              {item.director ? <Text style={styles.directorText}>Director: {item.director}</Text> : null}
              {item.actors && item.actors.length > 0 && (
                <Text style={styles.actorsText}>
                  Actors: {item.actors.join(', ')}
                </Text>
              )}
              {item.genres && item.genres.length > 0 && (
                <Text style={styles.genreText}>
                  Genre:  {item.genres.join(', ')}
                </Text>
              )}
              <Text numberOfLines={3} style={styles.cardOverview}>
               Overview: {item.overview || 'Açıklama bulunamadı.'}
              </Text>
              <View style={styles.infoRow}>
                <Text style={styles.ratingText}>⭐ {item.vote_average?.toFixed(1) || 'N/A'}</Text>
                <Text style={styles.cardDate}>📅 {item.release_date || 'Tarih yok'}</Text>
              </View>
              <TouchableOpacity
                style={styles.trailerButton}
                onPress={() => handleTrailerPress(item.trailer_url)}
              >
                <Text style={styles.trailerButtonText}>🎥 Fragmanı İzle</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 12,
    backgroundColor: '#f2f2f2',
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  cardImage: {
    width: 110,
    height: 165,
    resizeMode: 'cover',
  },
  cardContent: {
    flex: 1,
    padding: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  directorText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 2,
  },
  actorsText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 2,
  },
  genreText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 6,
  },
  cardOverview: {
    fontSize: 13,
    color: '#555',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#e50914',
  },
  cardDate: {
    fontSize: 12,
    color: '#777',
    fontStyle: 'italic',
  },
  trailerButton: {
    backgroundColor: '#e50914',
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  trailerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
  },
});

