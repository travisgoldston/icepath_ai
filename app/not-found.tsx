import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-snow">
      <Container className="py-28">
        <h1 className="type-h1 text-ink">That page is not here.</h1>
        <p className="mt-4 max-w-xl text-quiet">
          The link may be from an older version of the site. The current work is websites, local
          visibility, and website care.
        </p>
        <div className="mt-8">
          <Button href="/">Back to the homepage</Button>
        </div>
      </Container>
    </section>
  );
}
