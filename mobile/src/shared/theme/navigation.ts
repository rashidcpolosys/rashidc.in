import { DarkTheme, DefaultTheme } from "expo-router";

export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#f4f4f5",
    card: "#ffffff",
    text: "#18181b",
    primary: "#0369a1",
    border: "#e4e4e7",
  },
};

export const darkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#18181b",
    card: "#27272a",
    text: "#fafafa",
    primary: "#38bdf8",
    border: "#3f3f46",
  },
};