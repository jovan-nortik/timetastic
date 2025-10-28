import LoginForm from "./LoginForm";

export default function AuthenticationPage() {
  const handleLogin = (email: string, password: string) => {
    console.log("Loggin in with:", email, password);
  };

  return <LoginForm onLogin={handleLogin} />;
}
