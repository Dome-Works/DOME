import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-background p-8 text-center">
      <h1 className="font-heading text-lg font-semibold">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Button asChild variant="outline" size="sm">
        <Link to="/">Go to Overview</Link>
      </Button>
    </div>
  )
}
