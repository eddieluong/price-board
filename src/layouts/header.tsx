import { BarChart3, LogIn, Moon, Sun, Wallet } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { TickerBar } from '@/components/ticker-bar'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/use-theme'
import { cn } from '@/utils'

const navLinks = [
  { label: 'Trade', to: '/' },
  { label: 'Markets', to: '/markets' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Earn', to: '/earn' },
]

function HeaderNavLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'text-sm transition-colors hover:text-foreground',
          isActive ? 'font-medium text-foreground' : 'text-muted-foreground',
        )
      }
    >
      {label}
    </NavLink>
  )
}

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card shadow-sm">
      <nav className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-8">
          <NavLink to="/" className="flex items-center gap-2">
            <BarChart3 className="size-5 text-primary" />
            <span className="text-lg font-bold">Test</span>
          </NavLink>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <HeaderNavLink key={link.to} to={link.to} label={link.label} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === 'dark' ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </Button>
          <Button variant="ghost" size="icon">
            <Wallet className="size-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <LogIn className="size-5" />
          </Button>
        </div>
      </nav>

      <div className="border-t border-border" />

      <TickerBar
        symbol="XRPUSD"
        price="$0.68"
        change={3.57}
        high="$0.713"
        low="$0.645"
        volume="$456,789,012"
      />
    </header>
  )
}
