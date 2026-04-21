import React, { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

import MainLayout from '../layout/MainLayout/MainLayout'
import AuthLayout from '../layout/AuthLayout/AuthLayout'
import ProtectedRoute from '../components/ProtectedRoute'

//lazy loaded pages
const Login=lazy(()=> import('../pages/Login'));
const Dashboard = lazy (()=>import ('../pages/Dashboard'));
const Tasks = lazy(()=>import('../pages/Tasks'));
const AddUsers=lazy(()=>import('../pages/AddUsers'));
const AddTask=lazy(()=>import('../pages/AddTask'));
const Projects=lazy(()=>import('../pages/Projects'));
const Profile=lazy(()=>import ('../pages/Profile'));
const Notifications=lazy(()=>import('../pages/Notifications')) 

//lazy loading tables
const TaskTable = lazy(()=>import('../features/task/TaskTable'));
const UsersTable=lazy(()=>import('../features/users/UsersTable'));
const ProjectTable=lazy(()=>import('../features/projects/ProjectTable'))

const AppRoutes = () => {
      return (
           <Suspense fallback={<h2>Loading...</h2>}>
            <Routes>
                  <Route element={<AuthLayout />}>
                        <Route path="/" element={<Login />} />
                  </Route>
                  <Route element={
                        <ProtectedRoute allowedRoles={["admin", "employee"]}>
                              <MainLayout />
                        </ProtectedRoute>
                  }>
                        <Route path="/notifications" element={
                              <ProtectedRoute allowedRoles={["admin","employee"]}>
                                     <Notifications />
                              </ProtectedRoute>
                             } />
                        <Route path="/dashboard" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <Dashboard />
                              </ProtectedRoute>
                        } />
                        <Route path="/tasks" element={
                              <ProtectedRoute allowedRoles={["admin", "employee"]}>
                                    <Tasks />
                              </ProtectedRoute>
                        } />
                        <Route path="/addtask" element={
                              <ProtectedRoute allowedRoles={["admin", "employee"]}>
                                    <AddTask />
                              </ProtectedRoute>
                        } />
                        <Route path="/add-users" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <AddUsers />
                              </ProtectedRoute>
                        } />
                        <Route path="/users" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <UsersTable />
                              </ProtectedRoute>
                        } />
                          <Route path="/project-table" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <ProjectTable />
                              </ProtectedRoute>
                        } />
                        <Route path="/tasks-details" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <TaskTable />
                              </ProtectedRoute>
                        } />
                        <Route path="/projects" element={
                              <ProtectedRoute allowedRoles={["admin"]}>
                                    <Projects />
                              </ProtectedRoute>
                        } />
                        <Route path="/profile" element={
                              <ProtectedRoute allowedRoles={["admin", "employee"]}>
                                    <Profile />
                              </ProtectedRoute>
                        } />
                        <Route path="/profile/:id" element={
                              <ProtectedRoute allowedRoles={["admin", "employee"]}>
                                    <Profile />
                              </ProtectedRoute>
                        } />

                  </Route>
            </Routes>
          </Suspense>

      )
}

export default AppRoutes
