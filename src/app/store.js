import {configureStore} from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import taskReducer from '../features/tasks/tasksSlice'
import employeesReducer from '../features/employees/employeeSlice'
export const store=configureStore({
    reducer:{
        auth:authReducer,
        task:taskReducer,
        employee:employeesReducer
    }

})