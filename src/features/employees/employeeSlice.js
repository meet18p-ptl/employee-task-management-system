import { createSlice } from "@reduxjs/toolkit";

const storedEmployees = JSON.parse(localStorage.getItem("employees")) || [];

const initialState = {
  employees: storedEmployees,
};
export const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.employees.push(action.payload);

      localStorage.setItem("employees", JSON.stringify(state.employees));
    },
    deleteEmployee: (state, action) => {
      state.employees = state.employees.filter(
        (employees) => employees.id !== action.payload,
      );
      localStorage.setItem("employees", JSON.stringify(state.employees));
    },
  },
});
export default employeesSlice.reducer;
export const { addEmployee, deleteEmployee } = employeesSlice.actions;
