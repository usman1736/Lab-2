import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

const ToDoList = () => {
  return (
    <ScrollView>
      <Pressable>
        <Text style={[styles.task, styles.taskText, styles.completed]}>
          Wake Up
        </Text>
      </Pressable>
      <Pressable>
        <Text style={[styles.task, styles.taskText, styles.completed]}>
          Clean Room
        </Text>
      </Pressable>
      <Pressable>
        <Text style={[styles.task, styles.taskText, styles.completed]}>
          Go To School
        </Text>
      </Pressable>
      <Pressable style={[styles.task, styles.taskText]}>
        <Text>Do Your Homework</Text>
      </Pressable>
    </ScrollView>
  );
};

export default ToDoList;

const styles = StyleSheet.create({
  task: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
  completed: {
    backgroundColor: "#e0e0e0",
  },
  taskText: {
    fontSize: 16,
  },
});
