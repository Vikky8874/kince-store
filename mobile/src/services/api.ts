import * as SecureStore from "expo-secure-store";
import { Linking } from "react-native";

const API_BASE = process.env.EXPO_PUBLIC_API_URL || "http://localhost:5001/api";
const TOKEN_KEY = "kince_access_token";

export async function getToken(): Promise<string | null> {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function setToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearToken(): Promise<void> {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function apiFetch<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const token = await getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  return res.json();
}

export async function openUpiIntent(upiUrl: string): Promise<boolean> {
  const supported = await Linking.canOpenURL(upiUrl);
  if (supported) {
    await Linking.openURL(upiUrl);
    return true;
  }
  return false;
}
