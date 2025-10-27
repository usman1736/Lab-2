/**
 * My To Do List App
 *
 * @format
 *
 */
import { View } from "react-native";
import ToDoForm from "../components/ToDoForm";
import ToDoList from "../components/ToDoList";
function App() {
  return (
    <View>
      <ToDoList />
      <ToDoForm />
    </View>
  );
}

export default App;
