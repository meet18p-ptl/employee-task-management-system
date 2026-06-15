import React from "react";
import { Link,useNavigate} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Navbar() {
  const dispatch = useDispatch();
  const navigate=useNavigate()

  const currentUser = useSelector((state) => state.auth.currentUser);

  const isAdmin =
    currentUser?.name === "admin" &&
    currentUser?.password === "admin";

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("currentUser");
    navigate('/login')
  };

  return (
    <nav className="bg-slate-800 text-white p-4 flex items-center gap-4">
      <Link to="/" className="hover:text-blue-400">
        Dashboard
      </Link>

      {isAdmin && (
        <>
          <Link to="/add-employee" className="hover:text-blue-400">
            Add Employee
          </Link>

          <Link to="/employee" className="hover:text-blue-400">
            Employee List
          </Link>

          <Link to="/add-task" className="hover:text-blue-400">
            Add Task
          </Link>
        </>
      )}

      <Link to="/task" className="hover:text-blue-400">
        Task List
      </Link>

      <div className="ml-auto">
        {!currentUser ? (
          <>
            <Link
              to="/login"
              className="mr-4 hover:text-blue-400"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="hover:text-blue-400"
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;