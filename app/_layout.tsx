import { Stack } from "expo-router";
import Toast from 'react-native-toast-message';

export default function RootLayout() {
  return (
    <>
      <Stack />
      {/* This must be at the very bottom of the component tree */}
      <Toast />
    </>
  );
}
