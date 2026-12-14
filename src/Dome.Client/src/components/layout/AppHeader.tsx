import { Fragment, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useLocation } from 'react-router'

import { CommandPalette } from '@/components/layout/CommandPalette'
import { Button } from '@/components/ui/button'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { getBreadcrumbs } from '@/lib/breadcrumbs'

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

export function AppHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const crumbs = getBreadcrumbs(pathname)

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-sidebar px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          {crumbs.map((crumb, index) => (
            <Fragment key={`${crumb.to ?? ''}|${crumb.label}`}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {crumb.to ? (
                  <BreadcrumbLink asChild>
                    <Link to={crumb.to}>{crumb.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <Button
        variant="outline"
        size="icon"
        aria-label={`Search (${shortcut})`}
        onClick={() => setSearchOpen(true)}
        className="ml-auto md:hidden"
      >
        <Search />
      </Button>
      <Button
        variant="outline"
        aria-label={`Search (${shortcut})`}
        onClick={() => setSearchOpen(true)}
        className="ml-auto hidden w-64 justify-start md:flex"
      >
        <Search />
        <span className="text-muted-foreground">Search…</span>
        <kbd className="ml-auto font-mono text-xs text-muted-foreground">{shortcut}</kbd>
      </Button>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
