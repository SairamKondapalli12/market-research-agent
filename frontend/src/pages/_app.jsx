import "@/assets/styles/globals.css";
import "@/assets/styles/variables.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { NotificationProvider } from "@/context/NotificationContext";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import Toast from "@/components/common/Toast";
import CommandPalette from "@/components/common/CommandPalette";
import { useCommandPalette } from "@/hooks/useCommandPalette";

function Shell({ children }) {
  const { open, setOpen, close } = useCommandPalette();
  return (
    <>
      {children}
      <Toast />
      <CommandPalette open={open} onClose={close} setOpen={setOpen} />
    </>
  );
}

export default function MyApp({ Component, pageProps }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <NotificationProvider>
          <AuthProvider>
            <Shell>
              <Component {...pageProps} />
            </Shell>
          </AuthProvider>
        </NotificationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}