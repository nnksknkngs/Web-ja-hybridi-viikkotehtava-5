import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Item } from "../types";

export default function TodoItem({ item, toggleDone }: { item: Item; toggleDone: (id: string) => void }) {
  return (
        <TouchableOpacity onPress={() => toggleDone(item.id)}>
            <View style={styles.rowFront}>
              <Text style={{ textDecorationLine: item.done ? 'line-through' : 'none',
                color: item.done ? 'gray' : 'black' }}>
                {item.name}
              </Text>
            </View>
          </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    rowFront: {
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderColor: '#eee',
    padding: 16,
  },
});