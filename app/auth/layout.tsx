const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-white dark:bg-gray-900">
      {children}
    </div>
  );
};

export default AuthLayout;
