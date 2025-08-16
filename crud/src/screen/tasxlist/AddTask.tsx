import axios from "axios";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../constant/RootStackParamList";
import Icon from "react-native-vector-icons/MaterialIcons";
import { baseUrl } from "../../constant/baseUrl";
import {useNavigation} from "@react-navigation/native";

const AddTask = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Pending" | "In Progress" | "Completed">("Pending");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [shakeAnimation] = useState(new Animated.Value(0));

  const statusOptions: ("Pending" | "In Progress" | "Completed")[] = ["Pending", "In Progress", "Completed"];
  const priorityOptions: ("Low" | "Medium" | "High")[] = ["Low", "Medium", "High"];

  const shakeForm = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };
const posttask = ()=>{
  const payload = {
    description: description,
    title: title,
    status: status
  }
  console.log("payload", payload);
  axios.post(`${baseUrl}/task/create`, payload, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  })
  .then((response) => {
    console.log(response.data);
    navigation.navigate("TaskList");
    Alert.alert("Success", "Task added successfully!");
  })
  .catch((error) => {
    console.log(error);
    Alert.alert("Error", "Failed to add task. Please try again.");
  })
  .finally(() => {
    resetForm();
  });
}
  const handleSubmit = () => {
    if (!title.trim()) {
      shakeForm();
      Alert.alert("Error", "Please enter a task title");
      return;
    }

    // Here you would typically save the task to your state/backend
    posttask();
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setDueDate("");
    setPriority("Medium");
  };

  const renderIcon = (iconName: string) => {
    return (
      <Text style={styles.iconText}>
        {iconName === "calendar" ? "📅" : ""}
      </Text>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Animated.View
          style={[
            styles.formContainer,
            { transform: [{ translateX: shakeAnimation }] },
          ]}
        >
          <Text style={styles.header}>Add New Task</Text>

          {/* Title Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Task Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter task title"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor="#999"
            />
          </View>

          {/* Description Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.multilineInput]}
              placeholder="Enter task description"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              placeholderTextColor="#999"
            />
          </View>

          {/* Status Selection */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Status</Text>
            <View style={styles.optionContainer}>
              {statusOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionButton,
                    status === option && styles[`${option.replace(" ", "")}Option`],
                  ]}
                  onPress={() => setStatus(option)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      status === option && styles.selectedOptionText,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

        

        

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Add Task</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 40,
  },
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 25,
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#34495e",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e9ecef",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: "#2c3e50",
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  optionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  optionButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e9ecef",
    alignItems: "center",
  },
  optionText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#7f8c8d",
  },
  selectedOptionText: {
    color: "#fff",
    fontWeight: "600",
  },
  PendingOption: {
    backgroundColor: "#f39c12",
    borderColor: "#f39c12",
  },
  InProgressOption: {
    backgroundColor: "#3498db",
    borderColor: "#3498db",
  },
  CompletedOption: {
    backgroundColor: "#2ecc71",
    borderColor: "#2ecc71",
  },
  LowPriorityOption: {
    backgroundColor: "#2ecc71",
    borderColor: "#2ecc71",
  },
  MediumPriorityOption: {
    backgroundColor: "#f39c12",
    borderColor: "#f39c12",
  },
  HighPriorityOption: {
    backgroundColor: "#e74c3c",
    borderColor: "#e74c3c",
  },
  dateInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  dateInput: {
    flex: 1,
  },
  dateIcon: {
    position: "absolute",
    right: 15,
  },
  iconText: {
    fontSize: 20,
  },
  submitButton: {
    backgroundColor: "#2ecc71",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#3498db",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default AddTask;

