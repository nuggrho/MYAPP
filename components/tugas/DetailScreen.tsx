import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.appbar}>
        <Ionicons name="arrow-back" size={24} color="#FF5B13" />
        <Text style={styles.appBarTitle}>Note Detail </Text>
      </View>
      <ScrollView>
        <Image
          style={{ width: "100%", height: 220 }}
          source={require("@/assets/images/img-03.png")}
        />
        <View style={styles.content}>
          <Text style={styles.tile}>Belajar Programming</Text>
          <Text style={styles.date}>Selasa, 13 Mei 2025</Text>
          <Text style={styles.description}>
            Mulailah dengan memahami dasar JavaScript seperti fungsi, array, dan
            async/await. Pelajari konsep component di React dan gunakan
            functional component serta hooks seperti useState dan useEffect.

            Bangun proyek kecil seperti to-do list untuk latihan. Gunakan
            dokumentasi resmi React dan manfaatkan React Developer Tools untuk
            debugging. Terakhir, bergabunglah dengan komunitas agar semangat
            belajar tetap terjaga.

            Bangun proyek kecil seperti to-do list untuk latihan. Gunakan
            dokumentasi resmi React dan manfaatkan React Developer Tools untuk
            debugging. Terakhir, bergabunglah dengan komunitas agar semangat
            belajar tetap terjaga.
          </Text>
        </View>
       
        <View style={{flexDirection: 'row', justifyContent: 'space-between', }}>
          <TouchableOpacity style={{backgroundColor: '#FF5B13', padding: 15, margin: 16, borderRadius: 8, alignItems: 'center', flex: 2}}>
            <Text style={{color: "white"}}>Update</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{backgroundColor: 'red', padding: 15, margin: 16, borderRadius: 8, alignItems: 'center', flex:2}}>
            <Text style={{color: "white"}}>Delete</Text>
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
