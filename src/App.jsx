import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Tutorials from './pages/Tutorials';
import Blogs from './pages/Blogs';
import Contact from './pages/Contact';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Modal from './components/ui/Modal';
import WorkoutForm from './components/workouts/WorkoutForm';
import { useModal } from './context/ModalContext';
import { useAuth } from './context/AuthContext';
import * as api from './services/api';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const MainLayout = ({ children }) => (
  <div className="min-h-screen bg-slate-50">
    <Header />
    <main className="p-4 sm:p-6 lg:p-8">
      {children}
    </main>
  </div>
);

function App() {
  const { isModalOpen, openModal, closeModal } = useModal();
  const [workouts, setWorkouts] = useState([]);
  const [chartData, setChartData] = useState({ weekly: [], category: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const { user, isAuthenticated } = useAuth();

  const fetchAppData = async () => {
    if (!isAuthenticated || !user) {
      setWorkouts([]);
      setChartData({ weekly: [], category: [] });
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    try {
      const [workoutsData, weeklyData, categoryData] = await Promise.all([
        api.getWorkouts(user.id),
        api.getWeeklyCaloriesSummary(user.id),
        api.getWorkoutCategorySummary(user.id),
      ]);
      setWorkouts(workoutsData);
      setChartData({ weekly: weeklyData, category: categoryData });
    } catch (error) {
      console.error("Failed to fetch app data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAppData();
  }, [isAuthenticated, user]);

  const handleFormSubmit = async (formData) => {
    if (!user) return;
    if (editingWorkout) {
      await api.updateWorkout(user.id, editingWorkout.id, formData);
      alert('Workout updated successfully!');
    } else {
      await api.addWorkout(user.id, formData);
      alert('Workout logged successfully!');
    }
    fetchAppData();
    handleCloseModal();
  };

  const handleEdit = (workout) => {
    setEditingWorkout(workout);
    openModal();
  };

  const handleDelete = async (workoutId) => {
    if (!user) return;
    if (window.confirm('Are you sure you want to delete this workout?')) {
      await api.deleteWorkout(user.id, workoutId);
      fetchAppData();
      alert('Workout deleted.');
    }
  };

  const handleCloseModal = () => {
    setEditingWorkout(null);
    closeModal();
  };

  const modalTitle = editingWorkout ? 'Edit Workout' : 'Log New Workout';

  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        <Route path="/*" element={
          <ProtectedRoute>
            <MainLayout>
              <Routes>
                <Route path="/" element={<Dashboard workouts={workouts} chartData={chartData} isLoading={isLoading} />} />
                <Route path="/workouts" element={<Workouts workouts={workouts} onEdit={handleEdit} onDelete={handleDelete} isLoading={isLoading} />} />
                <Route path="/tutorials" element={<Tutorials />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </MainLayout>
          </ProtectedRoute>
        } />
      </Routes>

      {isAuthenticated && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={modalTitle}>
          <WorkoutForm
            onSubmit={handleFormSubmit}
            onClose={handleCloseModal}
            initialData={editingWorkout}
          />
        </Modal>
      )}
    </>
  );
}

export default App;
