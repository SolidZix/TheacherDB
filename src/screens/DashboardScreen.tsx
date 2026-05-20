import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import StudentItem from "@/components/StudentItem";
import { logout } from "@/services/auth";
import { deleteStudent, getStudents, Student } from "@/services/database";
import { auth } from "@/services/firebase";

export default function DashboardScreen() {
  const router = useRouter();

  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const teacherId = auth.currentUser?.uid ?? "";

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getStudents(teacherId);
      setStudents(data);
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  }, [teacherId]);

  useFocusEffect(
    useCallback(() => {
      loadStudents();
    }, [loadStudents]),
  );

  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Student",
      "Are you sure you want to remove this student?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteStudent(id);
              loadStudents();
            } catch (error: any) {
              Alert.alert("Error", error.message);
            }
          },
        },
      ],
    );
  };

  const handleEdit = (student: Student) => {
    router.push({
      pathname: "/edit-student",
      params: {
        id: student.id,
        name: student.name,
        studentId: student.studentId,
        email: student.email,
      },
    });
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Students</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" style={styles.loader} />
      ) : (
        <FlatList
          data={students}
          keyExtractor={(item) => item.id!}
          renderItem={({ item }) => (
            <StudentItem
              student={item}
              onEdit={() => handleEdit(item)}
              onDelete={() => handleDelete(item.id!)}
            />
          )}
          contentContainerStyle={
            students.length === 0 ? styles.emptyContainer : styles.list
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No students yet.{"\n"}Tap "+ Add Student" to get started.
            </Text>
          }
          onRefresh={loadStudents}
          refreshing={loading}
        />
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add-student")}
      >
        <Text style={styles.addButtonText}>+ Add Student</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  logoutBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#dc2626",
  },
  logoutText: {
    color: "#dc2626",
    fontSize: 14,
    fontWeight: "500",
  },
  loader: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    fontSize: 16,
    lineHeight: 24,
  },
  addButton: {
    backgroundColor: "#2563eb",
    margin: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
