import React, { useContext, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { TaskContext } from '../context/TaskContext';

const HomeScreen = () => {
  const { tasks, addTask, deleteTask, toggleComplete } = useContext(TaskContext);
  const [text, setText] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Todo App</Text>

      <TextInput
        placeholder="Add task"
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <TouchableOpacity
        onPress={() => {
          addTask({ id: Date.now().toString(), title: text, completed: false });
          setText('');
        }}
      >
        <Text>Add</Text>
      </TouchableOpacity>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Text
            onPress={() => toggleComplete(item.id)}
            style={{
              textDecorationLine: item.completed ? 'line-through' : 'none',
              marginVertical: 5,
            }}
          >
            {item.title} ❌
          </Text>
        )}
      />
    </View>
  );
};

export default HomeScreen;