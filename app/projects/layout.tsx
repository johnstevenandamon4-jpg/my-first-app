export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <h2 className="px-8 pt-6 text-lg font-semibold">My Projects</h2>
      {children}
    </>
  );
}
