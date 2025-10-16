import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, Button, View, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { useState, useEffect } from 'react';
import MovieList from '../components/MovieList';

const BASE_URL = 'https://movie-mobile-app-api.onrender.com';

export default function HomeScreen() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const url = `${BASE_URL}/popular-movies`;
      const response = await axios.get(url);
      setMovies(response.data);
      setErrorMsg(null);
    } catch (error) {
      console.error(error);
      setErrorMsg('Filmler yüklenemedi 😔');
    } finally {
      setLoading(false);
    }
  };

  const fetchMoviesByName = async () => {
    if (!searchQuery.trim()) {
      setErrorMsg('Lütfen bir film adı girin');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const url = `${BASE_URL}/movie-search-by-title/${encodeURIComponent(searchQuery.trim())}`;
      const response = await axios.post(url);

      if (response.data.length === 0) {
        setErrorMsg('Film bulunamadı 😔');
        setMovies([]);
      } else {
        setMovies(response.data);
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Filmler yüklenemedi 😔');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#e50914" />
        <Text style={styles.loadingText}>Filmler yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Film ara..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.input}
      />
      <Button title="Ara" onPress={fetchMoviesByName} disabled={loading} />
      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
      <MovieList movies={movies} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
    alignItems: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '85%',
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  errorText: {
    color: '#e50914',
    marginTop: 8,
    marginBottom: 5,
    fontSize: 14,
    textAlign: 'center',
  },
});
