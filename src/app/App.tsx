/**
 * Web Güvenliği ve Gizlilik Demo Uygulaması
 *
 * Node.js + Express arka ucunu bellek içi olarak simüle eder; tüm zafiyet
 * demonstrasyonları gerçek bir sunucu olmadan istemci tarafında çalışır.
 * Her demo önce güvensiz kalıbı, ardından güvenli çözümü gösterir.
 *
 * Güvenlik başlıkları (Helmet eşdeğeri):
 *   Content-Security-Policy, X-Frame-Options, X-Content-Type-Options,
 *   Referrer-Policy, Strict-Transport-Security arayüzde belgelenmiştir.
 */

import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { ProfilePage } from "./components/ProfilePage";

interface Session {
  userId: number;
  username: string;
}

export default function App() {
  {/* MARKER-MAKE-KIT-INVOKED */}
  const [session, setSession] = useState<Session | null>(null);

  const handleLogin = (userId: number, username: string) => {
    setSession({ userId, username });
  };

  const handleLogout = () => {
    // Çıkışta demo localStorage kalıntılarını temizle
    localStorage.removeItem("jwt_token");
    setSession(null);
  };

  if (!session) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <ProfilePage
      userId={session.userId}
      username={session.username}
      onLogout={handleLogout}
    />
  );
}
