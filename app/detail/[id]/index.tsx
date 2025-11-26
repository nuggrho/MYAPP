import { notes } from "@/data/notesData";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const note = notes.find((note) => note.id === Number(id));


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appbar}>
        <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#FF5B13" />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>Note Detail </Text>
      </View>
      <ScrollView>
      <Image style={{ width: "100%", height: 220}} source={note?.image}/>
        <View style={styles.content}>
          <Text style={styles.tile}>{note?.title}</Text>
          <Text style={styles.date}>{note?.date}</Text>
          <Text style={styles.description}>{note?.description}</Text>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity
            style={{
              backgroundColor: "#FF5B13",
              padding: 15,
              margin: 16,
              borderRadius: 8,
              alignItems: "center",
              flex: 2,
            }}
            onPress={() => router.push(`/update/${note?.id}`)}
          >

            <Text style={{ color: "white" }} >Update</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: "red",
              padding: 15,
              margin: 16,
              borderRadius: 8,
              alignItems: "center",
              flex: 2,
            }}
          >
            <Text style={{ color: "white" }}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appbar: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 10,
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 8,
  },
  tile: {
    fontSize: 16,
    fontWeight: "bold",
  },
  date: {
    fontSize: 14,
    color: "gray",
  },
  description: {
    fontSize: 17,
    textAlign: "justify",
  },
});
