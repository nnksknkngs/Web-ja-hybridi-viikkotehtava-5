import React from "react";
import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SwipeListView } from "react-native-swipe-list-view";
import TodoItem from "./TodoItem";
import { Item } from "../types";

export default function TodoList({
  items,
  toggleDone,
  removeItem,
}: {
  items: Item[];
  toggleDone: (id: string) => void;
  removeItem: (id: string) => void;
}) {
  return (
    <SwipeListView
      data={items}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <TodoItem item={item} toggleDone={toggleDone} />
      )}
      renderHiddenItem={({ item }) => (
        <View style={styles.rowBack}>
          <TouchableOpacity onPress={() => removeItem(item.id)}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
      rightOpenValue={-75}
      disableRightSwipe
    />
  );
}

const styles = StyleSheet.create({
  rowBack: {
    backgroundColor: "#ddd",
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-end",
    paddingRight: 20,
  },
  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});