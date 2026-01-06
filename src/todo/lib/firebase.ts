import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from "firebase/firestore";
import type { Task, TaskRepository } from "./taskRepository";
import { db } from "../../config/firebase";

const COLLECTION_NAME = "todos";

export const newFirebaseTaskRepository = (): TaskRepository => {
  return {
    getAll: async (): Promise<Task[]> => {
      try {
        const todosCollection = collection(db, COLLECTION_NAME);
        const q = query(todosCollection, orderBy("createdAt", "asc"));
        const querySnapshot = await getDocs(q);

        return querySnapshot.docs.map((doc) => ({
          id: doc.id,
          title: doc.data().title,
          status: doc.data().status,
          createdAt: doc.data().createdAt,
          updatedAt: doc.data().updatedAt,
        }));
      } catch (error) {
        console.error("Error fetching todos from Firestore:", error);
        throw new Error(
          `Failed to fetch todos: ${error instanceof Error ? error.message : "Unknown error"}`,
        );
      }
    },

    create: async (title: string): Promise<Task> => {
      try {
        const docRef = doc(collection(db, COLLECTION_NAME));
        const now = Date.now();
        const newTodo: Task = {
          id: docRef.id,
          title,
          status: "Todo",
          createdAt: now,
          updatedAt: now,
        };

        await setDoc(docRef, newTodo);
        return newTodo;
      } catch (error) {
        console.error("Error creating todo in Firestore:", error);
        throw new Error(
          `Failed to create todo: ${error instanceof Error ? error.message : "Unknown error"}`,
        );
      }
    },

    update: async (id: string, updates: Partial<Task>): Promise<Task> => {
      try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          throw new Error(`Todo with id ${id} not found`);
        }

        const updateData = { ...updates, updatedAt: Date.now() };
        delete updateData.id;

        await updateDoc(docRef, updateData);

        const currentData = docSnap.data() as Omit<Task, "id">;
        return { id, ...currentData, ...updateData };
      } catch (error) {
        if (error instanceof Error && error.message.includes("not found")) {
          throw error;
        }
        console.error("Error updating todo in Firestore:", error);
        throw new Error(
          `Failed to update todo: ${error instanceof Error ? error.message : "Unknown error"}`,
        );
      }
    },

    delete: async (id: string): Promise<void> => {
      try {
        await deleteDoc(doc(db, COLLECTION_NAME, id));
      } catch (error) {
        console.error("Error deleting todo from Firestore:", error);
        throw new Error(
          `Failed to delete todo: ${error instanceof Error ? error.message : "Unknown error"}`,
        );
      }
    },
  };
};
