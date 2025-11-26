import { notes } from "@/data/notesData";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



const images = [
  require("@/assets/images/img-03.png"),
  require("@/assets/images/img-04.png"),
  require("@/assets/images/img-01.png"),
  require("@/assets/images/img-02.png"),
];

export default function UpdateScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const note = notes.find((note) =>note.id === Number(id));

const [selectedImage, setSelectedImage] = useState<number>(0);

useEffect(() => {
    if (note) {
        setTitle(note.title);
        setDescription(note.description);
        const imageIndex = images.findIndex((img) => img === note.image);

        console.log(imageIndex);
    }
}, [note]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appbar}>
        <TouchableOpacity onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#FF5B13" />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>Add Note</Text>
      </View>

      {/* Form Input */}
      <View style={styles.form}>
        <TextInput
          style={styles.inputTitle}
          placeholder="Note Title"
          selectionColor="#FF5B13"
          value={title}
        />

        <TextInput
          style={styles.inputContent}
          placeholder="Note Content"
          selectionColor="#FF5B13"
          textAlignVertical="top"
          multiline={true}
          value={description}
        />

        {/* Scroll gambar */} 
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {images.map((img, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.boxImage,
                selectedImage === index && styles.selectedImage,
              ]}
              onPress={() => setSelectedImage(index)}
            >
              <Image style={styles.Image} source={img} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tombol Update */}
        <View style={styles.btnWrapper}>
          <TouchableOpacity style={styles.btnUpdate}>
            <Text style={styles.btnText}>Update</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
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

  form: {
    padding: 10,
  },

  inputTitle: {
    borderWidth: 3,
    borderRadius: 8,
    borderColor: "#ccc",
    padding: 15,
    marginBottom: 15,
  },

  inputContent: {
    borderWidth: 3,
    borderRadius: 8,
    borderColor: "#ccc",
    padding: 15,
    marginBottom: 15,
    height: 150,
  },

  boxImage: {
    height: 100,
    width: 100,
    borderColor: "#ccc",
    borderWidth: 2,
    borderRadius: 8,
    marginRight: 10,
  },

  Image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },

  selectedImage: {
    borderColor: "#FF5B13",
    borderWidth: 4,
  },

  btnWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  btnUpdate: {
    backgroundColor: "#FF5B13",
    padding: 15,
    margin: 16,
    borderRadius: 8,
    alignItems: "center",
    flex: 1,
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
