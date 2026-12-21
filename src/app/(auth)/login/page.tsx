import LoginAuthForm from "@/components/forms/auth/LoginAuthForm";

export default function LoginPage() {
  const loginHendle = async () => {
    const response = await fetch("http://localhost:3000/api/login");
    console.log(`===> Respone: `, response);
    return response;
  };
  loginHendle().then((data) => console.log(data));
  return (
    <LoginAuthForm/>
  );
}
