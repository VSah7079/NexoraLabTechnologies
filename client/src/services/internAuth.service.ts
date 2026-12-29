const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

const INTERN_TOKEN_KEY = "nx_intern_token";
const INTERN_USER_KEY = "nx_intern_student";

export interface InternStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export const getInternToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(INTERN_TOKEN_KEY);
};

export const getStoredIntern = (): InternStudent | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(INTERN_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const INTERN_AUTH_EVENT = "nx-intern-auth-change";

const dispatchInternAuthChange = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(INTERN_AUTH_EVENT));
  }
};

const saveSession = (token: string, student: InternStudent) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(INTERN_TOKEN_KEY, token);
  localStorage.setItem(INTERN_USER_KEY, JSON.stringify(student));
  dispatchInternAuthChange();
};

export const clearInternSession = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(INTERN_TOKEN_KEY);
  localStorage.removeItem(INTERN_USER_KEY);
  dispatchInternAuthChange();
};

const authHeaders = () => {
  const token = getInternToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const internAuthService = {
  register: async (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<{
    success: boolean;
    requiresOtp?: boolean;
    email?: string;
    message?: string;
    student?: InternStudent;
    token?: string;
  }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Registration failed.");
    }
    if (data.token && data.student) {
      saveSession(data.token, data.student);
    }
    return data;
  },

  login: async (payload: {
    email: string;
    password: string;
  }): Promise<{
    success: boolean;
    requiresOtp?: boolean;
    email?: string;
    message?: string;
    student?: InternStudent;
    token?: string;
  }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Login failed.");
    }
    if (data.token && data.student) {
      saveSession(data.token, data.student);
    }
    return data;
  },

  verifyOtp: async (payload: {
    email: string;
    otp: string;
  }): Promise<{ success: boolean; student: InternStudent; token: string }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Invalid or expired OTP.");
    }
    saveSession(data.token, data.student);
    return data;
  },

  resendOtp: async (email: string): Promise<{ success: boolean; message: string }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/resend-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Could not resend OTP.");
    }
    return data;
  },

  forgotPassword: async (
    email: string
  ): Promise<{ success: boolean; email?: string; message: string }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Could not send password reset OTP.");
    }
    return data;
  },

  resetPassword: async (payload: {
    email: string;
    otp: string;
    newPassword: string;
  }): Promise<{ success: boolean; message: string }> => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Could not reset password.");
    }
    return data;
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE_URL}/internships/auth/me`, {
      headers: authHeaders(),
    });
    if (res.status === 401 || res.status === 403) {
      clearInternSession();
      throw new Error("SESSION_EXPIRED");
    }
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to load profile.");
    }
    if (data.student) {
      localStorage.setItem(INTERN_USER_KEY, JSON.stringify(data.student));
    }
    return data;
  },

  applyInternship: async (payload: Record<string, any>) => {
    const res = await fetch(`${API_BASE_URL}/internships/apply`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    if (res.status === 401 || res.status === 403) {
      clearInternSession();
      throw new Error("Your session expired. Please log in again.");
    }
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || "Failed to submit internship application.");
    }
    return data;
  },

  logout: clearInternSession,
  isLoggedIn: () => Boolean(getInternToken()),
  getStudent: getStoredIntern,
};
