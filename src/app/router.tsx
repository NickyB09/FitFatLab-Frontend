import { createBrowserRouter, Navigate } from 'react-router-dom';

import { AuthLayout } from '@/components/layout/AuthLayout';
import { CoachShell } from '@/components/layout/CoachShell';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RecoveryPage } from '@/pages/auth/RecoveryPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { CoachDashboardPage } from '@/pages/coach/CoachDashboardPage';
import { NutritionBuilderPage } from '@/pages/coach/NutritionBuilderPage';
import { RoutineBuilderPage } from '@/pages/coach/RoutineBuilderPage';
import { RoutinesPage } from '@/pages/coach/RoutinesPage';
import { SchedulesPage } from '@/pages/coach/SchedulesPage';
import { StudentsPage } from '@/pages/coach/StudentsPage';

/**
 * Router centralizado:
 * - grupo auth para login/register/recovery
 * - grupo coach para el shell principal con sidebar/topbar
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/recovery-access', element: <RecoveryPage /> },
    ],
  },
  {
    path: '/coach',
    element: <CoachShell />,
    children: [
      { index: true, element: <Navigate to="/coach/dashboard" replace /> },
      { path: 'dashboard', element: <CoachDashboardPage /> },
      { path: 'students', element: <StudentsPage /> },
      { path: 'routines', element: <RoutinesPage /> },
      { path: 'routines/builder', element: <RoutineBuilderPage /> },
      { path: 'schedules', element: <SchedulesPage /> },
      { path: 'nutrition/builder', element: <NutritionBuilderPage /> },
    ],
  },
]);
