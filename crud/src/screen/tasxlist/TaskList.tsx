import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Pressable,
  Animated,
  Alert,
  ActivityIndicator,
  TextInput,
  BackHandler,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import axios from "axios";
import { baseUrl } from "../../constant/baseUrl";
import { useAppSelector } from "../../redux/Store";

type Task = {
  id: number;
  title: string;
  description: string;
  status: "Pending" | "In Progress" | "Completed" | "pending";
};

const TaskList: React.FC = () => {
  const user = useAppSelector((state: any) => state.auth.user);
  const token = useAppSelector((state: any) => state.auth.token);
  const email = useAppSelector((state: any) => state.auth.email);

  console.log("user", user, "token", token, "email", email);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [modalType, setModalType] = useState<"view" | "edit" | "delete" | null>(null);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [loading, setLoading] = useState(false);
  const [editForm, setEditForm] = useState<{ title: string; description: string; status: Task["status"] }>({
    title: "",
    description: "",
    status: "Pending",
  });

  const username = user || "Unknown User";

  // Handle hardware back button
  useEffect(() => {
    const backAction = () => {
      if (modalType) {
        // If modal is open, close it
        closeModal();
        return true; // Prevent default back behavior
      }
      if (token) {
        // If user is logged in, exit the app
        BackHandler.exitApp();
        return true; // Prevent default back behavior
      }
      // If not logged in, allow default navigation (e.g., back to login screen)
      return false;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    return () => backHandler.remove(); // Clean up listener on unmount
  }, [modalType, token]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "🌅 Good Morning";
    if (hour < 18) return "☀️ Good Afternoon";
    return "🌙 Good Evening";
  };

  const getTaskData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseUrl}/task/all`);
      if (Array.isArray(response.data.tasks)) {
        setTasks(response.data.tasks);
      } else {
        console.error("Unexpected API response:", response.data);
        Alert.alert("Error", "Invalid response from server.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTaskData();
  }, []);

  const getFormattedDate = () =>
    new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  const openModal = (type: "view" | "edit" | "delete", task: Task) => {
    setSelectedTask(task);
    setModalType(type);
    if (type === "edit") {
      setEditForm({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    }
    Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  };

  const closeModal = () => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => {
      setSelectedTask(null);
      setModalType(null);
      setEditForm({ title: "", description: "", status: "Pending" });
    });
  };

  const deleteTask = async () => {
    if (!selectedTask) return;
    try {
      setLoading(true);
      await axios.delete(`${baseUrl}/task/${selectedTask.id}`);
      closeModal();
      await getTaskData();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to delete task.");
    } finally {
      setLoading(false);
    }
  };

  const updateTask = async () => {
    if (!selectedTask) return;
    try {
      setLoading(true);
      const updatedTask = {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        status: editForm.status,
      };
      if (!updatedTask.title || !updatedTask.description) {
        Alert.alert("Error", "Title and description cannot be empty.");
        return;
      }
      await axios.put(`${baseUrl}/task/${selectedTask.id}`, updatedTask);
      closeModal();
      await getTaskData();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Failed to update task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status: Task["status"]) => {
    switch (status) {
      case "Pending":
      case "pending":
        return styles.statusPending;
      case "In Progress":
        return styles.statusInProgress;
      case "Completed":
        return styles.statusCompleted;
      default:
        return styles.statusPending;
    }
  };

  const renderTask = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={[styles.taskCard, item.status === "Completed" && styles.completedTaskCard]}
      activeOpacity={0.9}
      onPress={() => openModal("view", item)}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.taskTitle}>{item.title}</Text>
        <Text style={styles.taskDescription}>{item.description}</Text>
        <View style={styles.statusContainer}>
          <Text style={[styles.status, getStatusStyle(item.status)]}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.viewBtn]}
          onPress={(e) => {
            e.stopPropagation();
            openModal("view", item);
          }}
        >
          <Text style={styles.btnText}>👁</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.editBtn]}
          onPress={(e) => {
            e.stopPropagation();
            openModal("edit", item);
          }}
        >
          <Text style={styles.btnText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={(e) => {
            e.stopPropagation();
            openModal("delete", item);
          }}
        >
          <Text style={styles.btnText}>🗑</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#2ecc71" />
        </View>
      )}

      <View style={styles.header}>
        <Text style={styles.greeting}>
          {getGreeting()}, {username} 👋
        </Text>
        <Text style={styles.date}>{getFormattedDate()}</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {tasks.filter((t) => t.status === "Pending" || t.status === "pending").length}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {tasks.filter((t) => t.status === "In Progress").length}
            </Text>
            <Text style={styles.statLabel}>In Progress</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {tasks.filter((t) => t.status === "Completed").length}
            </Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTask}
        contentContainerStyle={styles.listContent}
      />

      <Modal animationType="fade" transparent visible={!!modalType} onRequestClose={closeModal}>
        <Pressable style={styles.modalOverlay} onPress={closeModal}>
          <Animated.View
            style={[styles.modalContent, { opacity: fadeAnim, transform: [{ scale: fadeAnim }] }]}
            onStartShouldSetResponder={() => true}
          >
            {modalType === "view" && selectedTask && (
              <>
                <Text style={styles.modalTitle}>{selectedTask.title}</Text>
                <View style={styles.divider} />
                <Text style={styles.modalDesc}>{selectedTask.description}</Text>
                <View style={[styles.modalStatusContainer, getStatusStyle(selectedTask.status)]}>
                  <Text style={styles.modalStatusText}>Status: {selectedTask.status}</Text>
                </View>
                <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
            {modalType === "edit" && selectedTask && (
              <>
                <Text style={styles.modalTitle}>Edit Task</Text>
                <View style={styles.divider} />
                <TextInput
                  style={styles.input}
                  value={editForm.title}
                  onChangeText={(text) => setEditForm({ ...editForm, title: text })}
                  placeholder="Task Title"
                  placeholderTextColor="#95a5a6"
                />
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={editForm.description}
                  onChangeText={(text) => setEditForm({ ...editForm, description: text })}
                  placeholder="Task Description"
                  placeholderTextColor="#95a5a6"
                  multiline
                  numberOfLines={4}
                />
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={editForm.status}
                    onValueChange={(value) => setEditForm({ ...editForm, status: value })}
                    style={styles.picker}
                  >
                    <Picker.Item label="Pending" value="Pending" />
                    <Picker.Item label="In Progress" value="In Progress" />
                    <Picker.Item label="Completed" value="Completed" />
                  </Picker>
                </View>
                <View style={styles.confirmButtons}>
                  <TouchableOpacity
                    style={[styles.confirmBtn, styles.cancelBtn]}
                    onPress={closeModal}
                  >
                    <Text style={styles.confirmBtnText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.confirmBtn, styles.saveBtn]}
                    onPress={updateTask}
                  >
                    <Text style={styles.confirmBtnText}>Save Changes</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
            {modalType === "delete" && selectedTask && (
              <>
                <Text style={styles.modalTitle}>Delete Task</Text>
                <View style={styles.divider} />
                <Text style={styles.deleteText}>
                  Are you sure you want to delete "{selectedTask.title}"?
                </Text>
                <View style={styles.confirmButtons}>
                  <TouchableOpacity style={[styles.confirmBtn, styles.cancelBtn]} onPress={closeModal}>
                    <Text style={styles.confirmBtnText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.confirmBtn, styles.deleteConfirmBtn]}
                    onPress={deleteTask}
                  >
                    <Text style={styles.confirmBtnText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default TaskList;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  header: {
    marginBottom: 20,
    backgroundColor: "#2ecc71",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  greeting: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 5 },
  date: { fontSize: 16, color: "#d1f7e4", marginBottom: 20 },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 12,
    padding: 15,
  },
  statItem: { alignItems: "center", flex: 1 },
  statNumber: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  statLabel: { fontSize: 14, color: "#d1f7e4", marginTop: 5 },
  listContent: { paddingBottom: 20 },
  taskCard: {
    backgroundColor: "#fff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: "#3498db",
  },
  completedTaskCard: { borderLeftColor: "#2ecc71", opacity: 0.9 },
  taskTitle: { fontSize: 18, fontWeight: "600", color: "#2c3e50", marginBottom: 5 },
  taskDescription: { fontSize: 14, color: "#7f8c8d", marginBottom: 10, lineHeight: 20 },
  statusContainer: { alignSelf: "flex-start" },
  status: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 50,
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    overflow: "hidden",
  },
  statusPending: { backgroundColor: "#f39c12" },
  statusInProgress: { backgroundColor: "#3498db" },
  statusCompleted: { backgroundColor: "#2ecc71" },
  actions: { justifyContent: "space-around", marginLeft: 10, minWidth: 50 },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 3,
  },
  viewBtn: { backgroundColor: "#3498db" },
  editBtn: { backgroundColor: "#f39c12" },
  deleteBtn: { backgroundColor: "#e74c3c" },
  btnText: { color: "#fff", fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 25,
    width: "100%",
    maxWidth: 400,
  },
  modalTitle: { fontSize: 22, fontWeight: "bold", color: "#2c3e50", marginBottom: 10 },
  divider: { height: 1, backgroundColor: "#ecf0f1", marginVertical: 10 },
  modalDesc: { fontSize: 16, color: "#34495e", marginBottom: 15, lineHeight: 24 },
  modalStatusContainer: { padding: 10, borderRadius: 8, marginBottom: 20 },
  modalStatusText: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  closeBtn: { backgroundColor: "#3498db", padding: 12, borderRadius: 8, alignItems: "center" },
  saveBtn: { backgroundColor: "#2ecc71", padding: 12, borderRadius: 8, alignItems: "center" },
  closeText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  deleteText: { fontSize: 16, color: "#7f8c8d", marginBottom: 20, lineHeight: 24 },
  confirmButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  confirmBtn: { flex: 1, padding: 12, borderRadius: 8, alignItems: "center", marginHorizontal: 5 },
  cancelBtn: { backgroundColor: "#95a5a6" },
  deleteConfirmBtn: { backgroundColor: "#e74c3c" },
  confirmBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ecf0f1",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: "#2c3e50",
    marginBottom: 15,
    backgroundColor: "#f8f9fa",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ecf0f1",
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#f8f9fa",
  },
  picker: {
    height: 50,
    fontSize: 16,
    color: "#2c3e50",
  },
});

