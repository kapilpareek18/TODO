"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import TodoInput from "../components/TodoInput";
import TodoItems from "../components/TodoItems";

export default function TodoApp() {
  const [inputValue, setInputValue] =
    useState("");

  const [arrayList, setArrayList] =
    useState<string[]>([]);

  const [editIndex, setEditIndex] =
    useState<number | null>(null);

  async function fetchTasks() {
    const response = await axios.get(
      "/api/task"
    );

    const taskTitles = response.data.map(
      (task: { title: string }) =>
        task.title
    );

    setArrayList(taskTitles);
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setInputValue(e.target.value);
  }

  async function handleAdd() {
    if (inputValue.trim() === "") {
      return;
    }

    if (editIndex !== null) {
      const updatedTodos = [...arrayList];

      updatedTodos[editIndex] =
        inputValue;

      setArrayList(updatedTodos);

      setEditIndex(null);
    } else {
      await axios.post("/api/task", {
        title: inputValue,
      });

      fetchTasks();
    }

    setInputValue("");
  }

  function handleDelete(index: number) {
    const filteredTodos =
      arrayList.filter(
        (_, currentIndex) =>
          currentIndex !== index
      );

    setArrayList(filteredTodos);
  }

  function handleFetch(
    todo: string,
    index: number
  ) {
    setInputValue(todo);

    setEditIndex(index);
  }

  return (
    <div className="todoContainer">
      <div className="todoCard">
        <h1>Todo List</h1>

        <TodoInput
          inputValue={inputValue}
          handleChange={handleChange}
          handleAdd={handleAdd}
        />

        <TodoItems
          arrayList={arrayList}
          handleDelete={handleDelete}
          handleFetch={handleFetch}
        />
      </div>
    </div>
  );
} 