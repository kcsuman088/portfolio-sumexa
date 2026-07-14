import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center px-5 py-24 text-center">
      <Container>
        <p className="font-display text-8xl font-bold text-primary">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold">This page drifted out of the funnel.</h1>
        <p className="mx-auto mt-4 max-w-xl leading-8 text-ink/65">The page you are looking for does not exist or has moved.</p>
        <ButtonLink href="/" className="mt-8">Back Home</ButtonLink>
      </Container>
    </section>
  );
}
