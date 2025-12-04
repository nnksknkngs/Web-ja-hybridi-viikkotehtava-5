import { useReducer } from 'react';
import { Item } from "../types";

type Action =
  | { type: "ADD"; payload: string }
  | { type: "TOGGLE"; payload: string }
  | { type: "REMOVE"; payload: string };


function todosReducer(state: Item[], action: Action): Item[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now().toString(),
          name: action.payload,
          done: false,
        },
      ];

    case "TOGGLE":
      return state.map(item =>
        item.id === action.payload
          ? { ...item, done: !item.done }
          : item
      );

    case "REMOVE":
      return state.filter(item => item.id !== action.payload);

    default:
      return state;
  }
}

export function useTodos() {
  const [items, dispatch] = useReducer(todosReducer, []);

  const addItem = (text: string) => {
    if (text.trim()) {
      dispatch({ type: "ADD", payload: text.trim() });
    }
  };

  const toggleDone = (id: string) => {
    dispatch({ type: "TOGGLE", payload: id });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE", payload: id });
  };

  return {
    items,
    addItem,
    toggleDone,
    removeItem,
  };
}