import { FpsCounter } from '@/components'
import { Footer } from '@/layouts/footer'
import { Header } from '@/layouts/header'

export function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      <FpsCounter />
    </div>
  )
}
