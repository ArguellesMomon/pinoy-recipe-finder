import { Container } from "./ui/Container";

export function Footer() {
  return (
    <footer className="bg-leaf-dark">
      <Container className="flex flex-col gap-2 py-10 text-paper/70 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-xl text-paper">Lutong Bahay</p>
        <p className="text-sm">
          A home cook&apos;s guide to classic Filipino dishes.
        </p>
      </Container>
    </footer>
  );
}
