import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../services/AuthContext";
import Loader from "./Loader";

function ProtectedRoute({ children }) {
  const { token, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="mx-auto mt-20 max-w-md">
        <Loader label="Checking your session..." />
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;

