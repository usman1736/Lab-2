import { Button, StyleSheet, TextInput, View } from "react-native";

const ToDoForm = () => {
  return (
    <View>
      <View style={styles.form}>
        <TextInput placeholder="Add Task" style={styles.input} />
        <Button title="Add Task" />
      </View>
    </View>
  );
};

export default ToDoForm;

const styles = StyleSheet.create({
  form: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
});
