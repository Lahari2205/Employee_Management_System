import axios from "axios";

const BASE_URL = "http://localhost:8080";

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (email, password) =>
  api.post("/auth/login", { email, password });

export const getAllEmployees = () =>
  api.get("/admin/employees");

export const getEmployeeById = (id) =>
  api.get(`/admin/employee/${id}`);

export const addEmployee = (employee) =>
  api.post("/admin/employee", employee);

export const updateEmployee = (id, employee) =>
  api.put(`/admin/employee/${id}`, employee);

export const deleteEmployee = (id) =>
  api.delete(`/admin/employee/${id}`);

export const applyLeave = (leave) =>
  api.post("/leave/apply", leave);

export const getMyLeaves = () =>
  api.get("/leave/employee");

export const getAllLeaves = () =>
  api.get("/leave/admin/all");

export const approveLeave = (id) =>
  api.put(`/leave/approve/${id}`);

export const rejectLeave = (id) =>
  api.put(`/leave/reject/${id}`);

export const getSalary = () =>
  api.get("/salary/employee");

export const addSalary = (salary) =>
  api.post("/salary/add", salary);

export const getAllSalaries = () => api.get("/salary/all");