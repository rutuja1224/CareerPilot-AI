import {Routes,Route} from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import Resume from "../pages/Resume";

function AppRoutes(){
    return(
     
        <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register"element = {<Register />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/dashboard" 
            element={
                <ProtectedRoute>
                <Dashboard />
                </ProtectedRoute>
            } 
            
        />
          <Route
                path="/resume"
                element={
                    <ProtectedRoute>
                        <Resume />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<NotFound />} />
            </Routes>
        
    );
}

export default AppRoutes;