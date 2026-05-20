import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    query,
    updateDoc,
    where,
} from "firebase/firestore";
import { db } from "./firebase";

export interface Student {
  id?: string;
  name: string;
  studentId: string;
  email: string;
  teacherId: string;
}

export const getStudents = async (teacherId: string): Promise<Student[]> => {
  const q = query(
    collection(db, "students"),
    where("teacherId", "==", teacherId),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<Student, "id">),
  }));
};

export const addStudent = async (
  student: Omit<Student, "id">,
): Promise<string> => {
  const ref = await addDoc(collection(db, "students"), student);
  return ref.id;
};

export const updateStudent = async (
  id: string,
  data: Partial<Omit<Student, "id">>,
): Promise<void> => {
  await updateDoc(doc(db, "students", id), data);
};

// Permanently delete a student by document ID
export const deleteStudent = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, "students", id));
};
