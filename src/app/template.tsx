// A template re-mounts on every navigation, so each page gets the short fade-in from globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
