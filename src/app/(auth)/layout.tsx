import AuthSlider from "@/components/auth/AuthSlider";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <div className="lg:w-[50%] shrink-0">
        <AuthSlider />
      </div>
      <div
        className="flex-1 flex items-center justify-center px-6 py-10 min-h-screen"
        style={{ background: "var(--color-dark)" }}
      >
        {children}
      </div>
    </div>
  );
}
