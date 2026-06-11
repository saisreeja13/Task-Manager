import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import HeaderComponent from './component/HeaderComponent';
import CreateAccount from './component/CreateAccount';
import LoginComponent from './component/LoginComponent';
import { getLoggedInUserId, isUserLoggedIn } from './service/AuthApiService';
import WelcomePage from './component/Welcome';
import TasksComponent from './component/TasksComponent';
import AddTaskComponent from './component/AddTaskComponent';
import TaskHistory from './component/TaskHistory';
import EditTask from "./component/EditTask";
import ViewTask from "./component/ViewTask";
import PrivateRoute from './component/PrivateRoute';
import Timer from './component/Timer';
import CountdownCard from './component/CountdownCard';
import ContactUs from './component/ContactUs';
import AboutUs from './component/AboutUs';
import Footer from './component/Footer';
import ForgotPasswordWithOTP from './component/ForgotPasswordWithOTP';
import Register from './component/Register';

function App() {
  const activeUserId = getLoggedInUserId();

  return (
    <BrowserRouter>
      <HeaderComponent />

      <Routes>
        {/* Public Routes */}
        <Route path='/' element={<WelcomePage />} />
        <Route path='/login' element={<LoginComponent />} />
        <Route path='/create-account' element={<Register />} />
        <Route path='/contactUs' element={<ContactUs />} />
        <Route path='/aboutUs' element={<AboutUs />} />
        <Route path='/forgotPasswordWithOTP' element={<ForgotPasswordWithOTP />} />

        {/* Protected Routes */}
        <Route
          path='/tasks'
          element={
            <PrivateRoute>
              <TasksComponent userId={activeUserId} />
            </PrivateRoute>
          }
        />
        <Route
          path='/add-task'
          element={
            <PrivateRoute>
              <AddTaskComponent userId={activeUserId} />
            </PrivateRoute>
          }
        />
        <Route
          path='/history'
          element={
            <PrivateRoute>
              <TaskHistory userId={activeUserId} />
            </PrivateRoute>
          }
        />
        <Route
          path='/update-task/:id'
          element={
            <PrivateRoute>
              <AddTaskComponent userId={activeUserId} />
            </PrivateRoute>
          }
        />
        <Route
          path='/edit-task/:taskId'
          element={
            <PrivateRoute>
              <EditTask />
            </PrivateRoute>
          }
        />
        <Route
          path='/view-task/:taskId'
          element={
            <PrivateRoute>
              <ViewTask />
            </PrivateRoute>
          }
        />
        <Route
          path='/events'
          element={
            <PrivateRoute>
              <Timer />
            </PrivateRoute>
          }
        />
        <Route
          path='/countdownCard'
          element={
            <PrivateRoute>
              <CountdownCard />
            </PrivateRoute>
          }
        />
        

        {/* Fallback for unmatched routes */}
        <Route path='*' element={<Navigate to="/" />} />

        
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
