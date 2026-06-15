import { createSlice } from "@reduxjs/toolkit";
const storedTask = JSON.parse(localStorage.getItem("tasks")) || [];
const initialState = {
  tasks: storedTask,
};
export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTasks: (state, action) => {
      state.tasks.push(action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
    deleteTasks: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.tasks.find((task) => task.id == id);
      if (task) {
        task.status = status;
      }
      localStorage.setItem("tasks", JSON.stringify(state.tasks));
    },
  },
});
export default tasksSlice.reducer;
export const { addTasks, deleteTasks, updateTaskStatus } = tasksSlice.actions;
