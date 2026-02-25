import { SignIn } from "@clerk/nextjs";

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center ">
      <SignIn />
    </div>
  );
};

export default Page;
