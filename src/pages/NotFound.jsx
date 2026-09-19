import { Link } from "react-router-dom";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  useDocumentHead({ title: "Page not found" });

  return (
    <Container className="flex flex-col items-center gap-4 py-24 text-center">
      <p className="font-display text-6xl text-ink/20">404</p>
      <h1 className="font-display text-3xl text-ink">Page not found</h1>
      <p className="max-w-sm text-ink/60">
        That recipe or page doesn&apos;t exist. Let&apos;s get you back to
        the kitchen.
      </p>
      <Button as={Link} to="/" className="mt-2">
        Back to Home
      </Button>
    </Container>
  );
}
