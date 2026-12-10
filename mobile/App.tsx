import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface User {
  id: string;
  email: string;
  username: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_API_URL}/users`,
          {
            headers: {
              'ngrok-skip-browser-warning': 'true',
            },
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data: User[] = await response.json();
        setUsers(data);
      } catch (err) {
        setError('Impossible de récupérer les utilisateurs.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Music Room 🎵</Text>

      <Text style={styles.subtitle}>Utilisateurs</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#1DB954" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text style={styles.user}>{item.username}</Text>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Aucun utilisateur.</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 24,
    paddingTop: 70,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 22,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  user: {
    color: '#FFFFFF',
    fontSize: 18,
    padding: 15,
    backgroundColor: '#282828',
    marginBottom: 10,
    borderRadius: 8,
  },
  error: {
    color: '#FF5555',
  },
  empty: {
    color: '#AAAAAA',
  },
});