export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {children}
      <p className="mt-8 text-center text-xs text-muted-foreground">
        Founded by{" "}
        <a
          href="https://seymur.top"
          className="font-medium text-foreground hover:text-primary transition-colors"
        >
          Seymur Aghayev
        </a>
      </p>
    </div>
  )
}
