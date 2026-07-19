import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <Container>
        <div className="flex flex-col items-center gap-2 text-center text-sm text-foreground-muted sm:flex-row sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Haru</p>
          <p>現場の「困った」を、仕組みに変える。</p>
        </div>
      </Container>
    </footer>
  );
}
