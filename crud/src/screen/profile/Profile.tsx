import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import { useAppSelector } from "../../redux/Store";
import axios from "axios";
import { baseUrl } from "../../constant/baseUrl";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../constant/RootStackParamList";

const Profile = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const user = useAppSelector((state) => state.auth.user);
  const email = useAppSelector((state) => state.auth.email);
  const location = useAppSelector((state) => state.location.places);

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true); // start loader
    try {
      const response = await axios.post(
        `${baseUrl}/user/logout`,
        {},
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response.data);
      navigation.navigate("Login");
    } catch (error) {
      console.log("Logout error:", error);
    } finally {
      setLoading(false); // stop loader
    }
  };

  return (
    <View style={styles.container}>
      {/* Green Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>My Profile</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image
          source={{ uri: "https://via.placeholder.com/100" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user || "Chandan"}</Text>
        <Text style={styles.email}>{email || "Gk6oI@example.com"}</Text>

        {/* Details */}
        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>LOCATION</Text>
            <Text style={styles.detailValue}>{location || "Chennai"}</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Joined</Text>
            <Text style={styles.detailValue}>Jan 2023</Text>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.logoutText}>Logout</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
  },
  header: {
    height: 150,
    backgroundColor: "#2ecc71",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  profileCard: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: -60,
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#2ecc71",
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2ecc71",
  },
  email: {
    fontSize: 14,
    color: "#4CAF50",
    marginBottom: 20,
  },
  details: {
    width: "100%",
    marginBottom: 20,
  },
  detailItem: {
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: "#1B5E20",
    fontWeight: "600",
  },
  detailValue: {
    fontSize: 16,
    color: "#2E7D32",
  },
  logoutButton: {
    backgroundColor: "#2ecc71",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
