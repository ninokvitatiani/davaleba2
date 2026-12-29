import React from "react";
import { View, Text, Image, FlatList, StyleSheet, SafeAreaView } from "react-native";

const songs = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    duration: "3:20",
    releaseYear: 2019,
    isFavorite: true,
    img: "https://picsum.photos/seed/blinding/200/200",
  },
  {
    id: 2,
    title: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile",
    genre: "Hip-Hop",
    duration: "5:26",
    releaseYear: 2002,
    isFavorite: false,
    img: "https://picsum.photos/seed/loseyourself/200/200",
  },
  {
    id: 3,
    title: "Numb",
    artist: "Linkin Park",
    album: "Meteora",
    genre: "Rock",
    duration: "3:07",
    releaseYear: 2003,
    isFavorite: true,
    img: "https://picsum.photos/seed/numb/200/200",
  },
  {
    id: 4,
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "Pop",
    duration: "3:53",
    releaseYear: 2017,
    isFavorite: false,
    img: "https://picsum.photos/seed/shapeofyou/200/200",
  },
  {
    id: 5,
    title: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    genre: "Rock",
    duration: "3:24",
    releaseYear: 2017,
    isFavorite: true,
    img: "https://picsum.photos/seed/believer/200/200",
  },
  {
    id: 6,
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    genre: "Pop",
    duration: "3:50",
    releaseYear: 2016,
    isFavorite: false,
    img: "https://picsum.photos/seed/starboy/200/200",
  },
  {
    id: 7,
    title: "Mockingbird",
    artist: "Eminem",
    album: "Encore",
    genre: "Hip-Hop",
    duration: "4:10",
    releaseYear: 2004,
    isFavorite: true,
    img: "https://picsum.photos/seed/mockingbird/200/200",
  },
  {
    id: 8,
    title: "Yellow",
    artist: "Coldplay",
    album: "Parachutes",
    genre: "Alternative Rock",
    duration: "4:29",
    releaseYear: 2000,
    isFavorite: false,
    img: "https://picsum.photos/seed/yellow/200/200",
  },
  {
    id: 9,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    genre: "Rock",
    duration: "5:55",
    releaseYear: 1975,
    isFavorite: true,
    img: "https://picsum.photos/seed/bohemian/200/200",
  },
  {
    id: 10,
    title: "Bad Guy",
    artist: "Billie Eilish",
    album: "When We All Fall Asleep",
    genre: "Electropop",
    duration: "3:14",
    releaseYear: 2019,
    isFavorite: false,
    img: "https://picsum.photos/seed/badguy/200/200",
  },
];

export default function App() {
  const renderSongItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.img }} style={styles.albumImage} />

      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.favorite}>
            {item.isFavorite ? "❤️ Favorite" : "🤍"}
          </Text>
        </View>

        <Text style={styles.artist}>{item.artist}</Text>
        <Text style={styles.album}>Album: {item.album}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{item.genre}</Text>
          <Text style={styles.metaText}>• {item.releaseYear}</Text>
          <Text style={styles.metaText}>• {item.duration}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🎵 My Music Playlist</Text>

      <FlatList
        data={songs}
        renderItem={renderSongItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginVertical: 16,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#1E1E1E",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  albumImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    flex: 1,
    marginRight: 8,
  },
  favorite: {
    fontSize: 12,
    color: "#FF4B5C",
    fontWeight: "600",
  },
  artist: {
    fontSize: 14,
    color: "#B3B3B3",
    fontWeight: "500",
    marginBottom: 2,
  },
  album: {
    fontSize: 12,
    color: "#888888",
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  metaText: {
    fontSize: 11,
    color: "#1DB954",
    fontWeight: "600",
  },
});