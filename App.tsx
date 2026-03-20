import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Modal,
  Animated,
} from 'react-native';

type Task = {
  id: string;
  title: string;
  date: Date;
  completed: boolean;
  opacity: Animated.Value;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
const [showTimePicker, setShowTimePicker] = useState(false);
const [selectedDate, setSelectedDate] = useState(new Date());

const addTask = () => {
  if (!title) return;

  const newTask: Task = {
    id: Date.now().toString(),
    title,
    date: selectedDate,
    completed: false,
    opacity: new Animated.Value(1),
  };

  setTasks([...tasks, newTask]);
  setTitle('');
  setModalVisible(false);
};

  const completeTask = (id: string) => {
    const updated = tasks.map(task => {
      if (task.id === id) {
        Animated.timing(task.opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => {
          setTasks(prev => prev.filter(t => t.id !== id));
        });

        return { ...task, completed: true };
      }
      return task;
    });

    setTasks(updated);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Hello, Dayze </Text>
      <Text style={styles.sub}>Your aesthetic todo list</Text>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        contentContainerStyle={{ marginTop: 20 }}
     renderItem={({ item }) => (
  <Animated.View style={[styles.card, { opacity: item.opacity }]}>
    
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      
      {/* ✅ Checkbox */}
      <TouchableOpacity
        onPress={() => completeTask(item.id)}
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          borderWidth: 1,
          borderColor: '#555',
          marginRight: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {item.completed && <Text style={{ fontSize: 14 }}>✓</Text>}
      </TouchableOpacity>

      {/* 📝 Task Content */}
      <TouchableOpacity onPress={() => completeTask(item.id)}>
        <Text
          style={[
            styles.taskText,
            item.completed && styles.completed,
          ]}
        >
          {item.title}
        </Text>

        <Text style={styles.date}>
          {item.date.toLocaleDateString()} {item.date.toLocaleTimeString()}
        </Text>
      </TouchableOpacity>

    </View>

  </Animated.View>
)}
      />

      {/* ➕ Floating Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>

      {/* 📝 Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Task</Text>

            <TextInput
              placeholder="Task..."
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />

         <TouchableOpacity onPress={() => setShowDatePicker(true)}>
  <Text style={styles.input}>
    Pick Date: {selectedDate.toDateString()}
  </Text>
</TouchableOpacity>

<TouchableOpacity onPress={() => setShowTimePicker(true)}>
  <Text style={styles.input}>
    Pick Time: {selectedDate.toLocaleTimeString()}
  </Text>
</TouchableOpacity>

            <TouchableOpacity style={styles.addBtn} onPress={addTask}>
              <Text style={{ color: '#fff' }}>Add</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ marginTop: 10 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
   {showDatePicker && (
  <DateTimePicker
    value={selectedDate}
    mode="date"
    display="default"
    onChange={(event, date) => {
      setShowDatePicker(false);
      if (date) {
        const newDate = new Date(selectedDate);
        newDate.setFullYear(date.getFullYear());
        newDate.setMonth(date.getMonth());
        newDate.setDate(date.getDate());
        setSelectedDate(newDate);
      }
    }}
  />
)}

{showTimePicker && (
  <DateTimePicker
    value={selectedDate}
    mode="time"
    display="spinner"
    onChange={(event, date) => {
      setShowTimePicker(false);
      if (date) {
        const newDate = new Date(selectedDate);
        newDate.setHours(date.getHours());

        newDate.setMinutes(date.getMinutes());
        setSelectedDate(newDate);
      }
    }}
  />
)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: '600',
    marginTop: 40,
  },
  sub: {
    color: '#888',
    marginTop: 5,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3,
  },
  taskText: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 25,
    backgroundColor: '#ff7aa2',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  plus: {
    color: '#fff',
    fontSize: 30,
    marginTop: -2,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  addBtn: {
    backgroundColor: '#ff7aa2',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
});