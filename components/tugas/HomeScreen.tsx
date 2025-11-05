import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const notes: Note[] = [
  {
    id: 1,
    image: require("@/assets/images/img-01.png"),
    title: "Belajar Mobile App",
    description: "Belajar membuat aplikasi mobile app",
    date: "29 Oktober 2025",
  },
  {
    id: 2,
    image: require("@/assets/images/img-02.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 3,
    image: require("@/assets/images/img-03.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 4,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  }, 
   {
    id: 5,
    image: require("@/assets/images/img-02.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 6,
    image: require("@/assets/images/img-03.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  },
  {
    id: 7,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  }, 
  {
    id: 8,
    image: require("@/assets/images/img-04.png"),
    title: "Belajar baclkend",
    description: "Belajar membuat website api",
    date: "30 Oktober 2025",
  }, 
];

type Note = {
  id: number;
  image: ImageSourcePropType | { uri: string };
  title: string;
  description: string;
  date: string;
};

const NoteItem = ({ item }: { item: Note }) => {
  return (
    <View style={styles.card}>
      <Image style={{ width: 80, height: 80 }} source={item.image} />

      <View style={styles.cardContainer}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDecs}>{item.description}</Text>
        <Text>{item.date}</Text>
      </View>
    </View>
  );
};

export default function Homescreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          style={{ width: 32, height: 32 }}
          source={require("@/assets/images/img.svg")}
        />
        <Text style={styles.kodeinText}>Kodein</Text>
        <Text style={styles.notesText}>Notes</Text>
      </View>

      <View style={styles.content}>
        <FlatList
          data={notes}
          renderItem={({ item }) => <NoteItem item={item} />}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ gap: 10, flexGrow: 1 }}
          ListEmptyComponent={<EmptyData />}
        />
      </View>

      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={32} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}


const EmptyData = () => {
    return ( 
        <View style={styles.emptyContainer}>  
            <Image
            style={{ width: 200, height: 200 }}
            source={require('@/assets/images/empty.png')}
            />
            <Text style={styles.emptyTitle}>Add Your First Note</Text>
            <Text  style={styles.emptyDecs}> 
                Save your thoughts, taks or inspirations 
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  kodeinText: {
    fontSize: 20,
    fontWeight: 700,
  },
  notesText: {
    fontSize: 20,
    fontWeight: 700,
    color: "#FF5B13",
  },

  content: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
  },

  fab: {
    position: "absolute",
    bottom: 70,
    right: 20,
    backgroundColor: "#FF5B13",
    width: 60,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 50,
  },

  card: {
    flexDirection: "row",
    gap: 4,
    padding: 6,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 1, 
  },

  cardContainer: {
    backgroundColor: "white", 
    padding: 8,
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cardDecs: {
    fontSize: 16,
  },
  cardDate: {
    fontSize: 14,
  },
  emptyContainer: {
    flex:1,
    justifyContent:"center",  
    alignItems:"center",
    gap:8,
  },
  emptyTitle: {
    fontSize:18,
    fontWeight:"bold",  
    marginTop: 8,
  },
  emptyDecs: {
    fontSize:16,
    color:"gray",
  },
});
