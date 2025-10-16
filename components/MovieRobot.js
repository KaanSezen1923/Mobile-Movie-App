import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Button,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  Image,
} from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

const BASE_URL = 'https://movie-mobile-app-api.onrender.com'; // .env'e taşıman önerilir

export default function MovieRobot() {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [minScore, setMinScore] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // 🎭 Türleri yükle
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const url = `${BASE_URL}/genre`;
        const res = await axios.get(url);
        setGenres(res.data || []);
      } catch (e) {
        console.error(e);
        setErrorMsg('Tür listesi yüklenemedi 😔');
      }
    };
    fetchGenres();
  }, []);

  const validateInputs = () => {
    if (minScore && (isNaN(minScore) || Number(minScore) < 0 || Number(minScore) > 10)) {
      setErrorMsg('Puan 0 ile 10 arasında olmalı');
      return false;
    }
    if (releaseYear && (isNaN(releaseYear) || releaseYear.length !== 4)) {
      setErrorMsg('Lütfen geçerli bir çıkış yılı girin (YYYY)');
      return false;
    }
    return true;
  };

  const onSearch = async () => {
    setErrorMsg(null);
    if (!validateInputs()) return;

    setLoading(true);
    try {
      // Query parametrelerini oluştur
      const params = {};

      if (selectedGenre) params.genre_id = selectedGenre;
      if (releaseYear) params.release_year = releaseYear;
      if (minScore) params.min_score = minScore;

      
      const url = `${BASE_URL}/filter-movies`;
      const res = await axios.get(url, { params });
      const results = res.data || [];

      if (results.length === 0) {
        setErrorMsg('Filtrelere uygun film bulunamadı 😔');
      }
      setMovies(results);
    } catch (e) {
      console.error('Hata detayı:', e.response?.data || e.message);
      setErrorMsg(e.response?.data?.detail || 'Filmler yüklenemedi 😔');
    } finally {
      setLoading(false);
    }
  };

  // 🧱 Form & Arama kısmı (FlatList header)
  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <Text style={styles.heading}>🎬 MovieRobot</Text>

      {/* Tür Seçimi */}
      <View style={styles.field}>
        <Text style={styles.label}>Tür</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedGenre}
            onValueChange={(val) => setSelectedGenre(val)}
            style={styles.picker}
          >
            <Picker.Item label="(Seçiniz)" value="" />
            {genres.map((g) => (
              <Picker.Item key={g.id} label={g.name} value={g.id} />
            ))}
          </Picker>
        </View>
      </View>

      {/* Minimum Puan */}
      <View style={styles.field}>
        <Text style={styles.label}>Minimum Puan (0-10)</Text>
        <TextInput
          style={styles.input}
          placeholder="Örn: 7.5"
          keyboardType="decimal-pad"
          value={minScore}
          onChangeText={setMinScore}
        />
      </View>

      {/* Çıkış Yılı */}
      <View style={styles.field}>
        <Text style={styles.label}>Çıkış Yılı</Text>
        <TextInput
          style={styles.input}
          placeholder="Örn: 2020"
          keyboardType="number-pad"
          maxLength={4}
          value={releaseYear}
          onChangeText={setReleaseYear}
        />
      </View>

      <View style={styles.searchRow}>
        <Button title={loading ? 'Aranıyor...' : 'Filmleri Bul'} onPress={onSearch} disabled={loading} />
      </View>

      {loading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Filmler aranıyor...</Text>
        </View>
      )}

      {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
    </View>
  );

  // 🎞️ Film kartı
  const renderMovieItem = ({ item }) => (
    <View style={styles.card}>
      {item.poster_path ? (
        <Image
          source={{ uri: item.poster_path }}
          style={styles.cardImage}
        />
      ) : (
        <View style={[styles.cardImage, styles.noImagePlaceholder]}>
          <Text style={styles.noImageText}>Poster Yok</Text>
        </View>
      )}
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardInfo}>Puan: {item.vote_average}</Text>
      <Text style={styles.cardInfo}>Yıl: {item.release_date?.slice(0, 4) || '-'}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.kav}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlatList
        data={movies}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.content}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  kav: { flex: 1, backgroundColor: '#fff' },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  headerContainer: {
    paddingTop: 24,
    paddingBottom: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  field: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
  },
  input: {
    height: 42,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fafafa',
  },
  picker: {
    height: 44,
    width: '100%',
  },
  searchRow: {
    marginTop: 8,
    marginBottom: 16,
  },
  loadingBox: {
    alignItems: 'center',
    marginVertical: 10,
  },
  loadingText: {
    marginTop: 8,
    color: '#555',
  },
  errorText: {
    color: '#e50914',
    marginBottom: 8,
  },
  card: {
    flexDirection: 'column',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 400,
  },
  noImagePlaceholder: {
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    color: '#888',
    fontSize: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  cardInfo: {
    fontSize: 14,
    color: '#444',
    paddingHorizontal: 10,
    paddingBottom: 6,
  },
});