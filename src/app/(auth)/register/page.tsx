import { RegisterAuthForm } from "@/components/forms/auth/RegisterAuthForm";

export default function RegisterPage() {
  const loginHendle = async () => {
    const response = await fetch("http://localhost:3000/api/register");
    console.log(`===> Respone: `, response);
    return response;
  };
  loginHendle().then((data) => console.log(data));
  return (
    <RegisterAuthForm/>
  );
}
