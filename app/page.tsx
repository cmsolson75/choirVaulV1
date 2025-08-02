// app/vault/page.tsx
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Contributor = {
  name: string
  link?: string
}

const contributors: Contributor[] = [
  {
    name: "Ryan Schwabe",
    link: "https://www.schwabedigital.com/",
  },
  {
    name: "Lil Aaron",
    link: "https://en.wikipedia.org/wiki/Lil_Aaron",
  },
  {
    name: "Henry Walter",
    link: "https://en.wikipedia.org/wiki/Cirkut",
  },
  {
    name: "Andrew Goldstein",
    link: "https://en.wikipedia.org/wiki/Andrew_Goldstein_(musician)",
  },
  {
    name: "Zakk Cervini",
    link: "https://en.wikipedia.org/wiki/Zakk_Cervini",
  },
]

export default function VaultPage() {
  return (
    <main className="bg-background min-h-screen py-16 px-4">
      <section className="max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
          I AM CHOIR Vault
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Honoring the artists and engineers who shaped our early sound. This page is permanent.
        </p>
        <hr className="border-muted mt-8" />
      </section>

      <section className="max-w-5xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
        {contributors.map((c, idx) => (
          <Card key={idx} className="h-full">
            <CardContent className="p-4 space-y-2">
              <div className="text-lg font-semibold">{c.name}</div>
              {c.link && (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-600 underline block pt-2"
                >
                  View Profile
                </a>
              )}
              <Badge variant="default">Alpha Contributor – v0.1</Badge>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}