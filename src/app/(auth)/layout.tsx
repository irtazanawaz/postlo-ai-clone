export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(169.8deg, rgba(123, 47, 255, 0.14) 0%, rgba(255, 107, 74, 0.07) 100%)" }}>
      {children}
    </div>
  );
}
