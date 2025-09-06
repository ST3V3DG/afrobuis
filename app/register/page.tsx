import UsersForm from "@/components/users-form";

export default function RegisterPage() {
  return (
    <>
      <div className="flex flex-col justify-center items-center p-6 min-h-svh bg-muted md:p-10">
        <div className="w-full max-w-sm">
          <UsersForm operation="create" />
        </div>
      </div>
    </>
  );
}
