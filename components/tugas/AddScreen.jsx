import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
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

export default function AddScreen() {
  const [selectedImage, setSelectedImage] = useState < Number > 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appbar}>
        <Ionicons name="arrow-back" size={24} color="#FF5B13" />
        <Text style={styles.appBarTitle}>Add Note </Text>
      </View>

      <View style={styles.from}>
        <TextInput
          style={styles.inputTitle}
          placeholder="Note Title"
          selectionColor="#FF5B13"
        />

        <TextInput
          style={styles.inputContent}
          placeholder="Note Content"
          selectionColor="#FF5B13"
          textAlignVertical="top"
          multiline={true}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {images.map((img, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.boxImage,
                selectedImage === index && styles.imageSelected,
              ]}
              onPress={() => setSelectedImage(index)}
            >
              <Image style={styles.Image} source={img} />
            </TouchableOpacity>
          ))},

          <View style={{flexDirection: 'row', justifyContent: 'space-between', }}>
          <TouchableOpacity style={{backgroundColor: '#FF5B13', padding: 15, margin: 16, borderRadius: 8, alignItems: 'center', flex: 2}}>
            <Text style={{color: "white"}}>Update</Text>
          </TouchableOpacity>
        </View>
          
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  appbar: {
    Height: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 10,
  },

  appBarTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  from: {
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
    boderColor: "#ccc",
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
});
