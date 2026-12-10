import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  ArrowUpCircle,
  CircleHelp,
  KeyRound,
  MoreHorizontal,
  Server,
} from 'lucide-react'

import { useSocketStatuses, useSockets } from '@/api/queries'
import { SocketKeyHelpDialog } from '@/components/SocketKeyHelpDialog'
import { AddHostDialog } from '@/components/hosts/AddHostDialog'
import { ChangeKeyDialog } from '@/components/hosts/ChangeKeyDialog'
import { DeleteHostDialog } from '@/components/hosts/DeleteHostDialog'
import {
  hostUpdateMessage,
  keyStateDetail,
  socketVersionLabel,
} from '@/components/hosts/hostStatusDetails'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { hostStatusView } from '@/lib/hostStatus'
import { cn } from '@/lib/utils'
import type { SocketRecord } from '@/types/sockets'

const columnCount = 6

export function HostsPage() {
  const navigate = useNavigate()
  const sockets = useSockets()
  const statuses = useSocketStatuses()
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [rekeyHost, setRekeyHost] = useState<SocketRecord | null>(null)
  const [deleteHost, setDeleteHost] = useState<SocketRecord | null>(null)
  const [isKeyHelpOpen, setIsKeyHelpOpen] = useState(false)

  const hosts = sockets.data?.sockets ?? []
  const statusById = new Map(
    (statuses.data ?? []).map((status) => [status.id, status]),
  )
  const hostsNeedingKey = hosts.filter((host) =>
    keyStateDetail(statusById.get(host.id)),
  ).length

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-auto p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Hosts
          </h1>
          <p className="text-sm text-muted-foreground">
            Register the DOME Socket agents the server should query.
          </p>
        </div>
        <Button type="button" onClick={() => setIsAddOpen(true)}>
          Add host
        </Button>
      </div>

      {sockets.isError ? (
        <div
          role="alert"
          className="flex items-center gap-3 text-sm text-destructive"
        >
          <span>Unable to load hosts. Confirm that the API is running.</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void sockets.refetch()}
          >
            Retry
          </Button>
        </div>
      ) : null}

      {hostsNeedingKey > 0 ? (
        <div className="flex items-start gap-3 rounded-lg border border-status-paused/30 bg-status-paused/10 p-4 text-sm">
          <KeyRound
            className="mt-0.5 size-4 shrink-0 text-status-paused"
            aria-hidden="true"
          />
          <div>
            <p className="font-medium">
              {hostsNeedingKey === 1
                ? '1 host needs a key'
                : `${hostsNeedingKey} hosts need a key`}
            </p>
            <p className="text-muted-foreground">
              Copy the key from each host's logs and enter it with Change key
              in that host's actions menu.{' '}
              <Button
                type="button"
                variant="link"
                size="xs"
                onClick={() => setIsKeyHelpOpen(true)}
              >
                Where do I find the key?
              </Button>
            </p>
          </div>
        </div>
      ) : null}

      {sockets.isSuccess && hosts.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed p-10 text-center">
          <Server className="size-8 text-muted-foreground" aria-hidden="true" />
          <h2 className="font-heading text-lg font-semibold">No hosts yet</h2>
          <p className="text-sm text-muted-foreground">
            Add a host to see its services in DOME.
          </p>
          <Button type="button" onClick={() => setIsAddOpen(true)}>
            Add host
          </Button>
        </div>
      ) : null}

      {sockets.isPending || hosts.length > 0 ? (
        <div className="rounded-lg border">
          {statuses.isError && !statuses.isFetching ? (
            <div
              role="alert"
              className="flex items-center gap-3 border-b px-4 py-2 text-sm text-destructive"
            >
              <span>Unable to load host status.</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void statuses.refetch()}
              >
                Retry
              </Button>
            </div>
          ) : null}
          <TooltipProvider>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Added</TableHead>
                  <TableHead className="w-12">
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sockets.isPending
                  ? Array.from({ length: 3 }, (_, index) => (
                      <TableRow key={index}>
                        {Array.from({ length: columnCount }, (_, cell) => (
                          <TableCell key={cell}>
                            <Skeleton className="h-4 w-full max-w-32" />
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  : hosts.map((host) => {
                      const status = statusById.get(host.id)
                      const view = status ? hostStatusView(status.state) : null
                      const detail = keyStateDetail(status)
                      const topologyPath = `/hosts/${encodeURIComponent(host.name)}/topology`
                      const settingsPath = `/hosts/${encodeURIComponent(host.name)}/settings`
                      const label = (
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 text-sm',
                            view?.className ?? 'text-muted-foreground',
                          )}
                        >
                          {view ? (
                            <view.icon className="size-4" aria-hidden="true" />
                          ) : statuses.isError && !statuses.isFetching ? (
                            <CircleHelp className="size-4" aria-hidden="true" />
                          ) : null}
                          {view?.label ??
                            (statuses.isError && !statuses.isFetching
                              ? 'Status unavailable'
                              : 'Checking…')}
                        </span>
                      )

                      return (
                        <TableRow key={host.id}>
                          <TableCell>
                            {detail ? (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <button type="button" className="rounded-sm">
                                    {label}
                                  </button>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="max-w-xs">
                                  {detail.tooltip}
                                </TooltipContent>
                              </Tooltip>
                            ) : (
                              label
                            )}
                          </TableCell>
                          <TableCell>
                            <Link
                              to={topologyPath}
                              className="font-medium hover:underline focus-visible:underline"
                            >
                              {host.name}
                            </Link>
                          </TableCell>
                          <TableCell>
                            <span className="font-mono text-xs">
                              {host.address}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="inline-flex items-center gap-2">
                              <span className="font-mono text-xs">
                                {socketVersionLabel(status)}
                              </span>
                              {status?.needsUpdate ? (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Badge variant="update" tabIndex={0}>
                                      <ArrowUpCircle aria-hidden="true" />
                                      Update available
                                    </Badge>
                                  </TooltipTrigger>
                                  <TooltipContent side="top">
                                    {hostUpdateMessage}
                                  </TooltipContent>
                                </Tooltip>
                              ) : null}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="text-muted-foreground">
                              {new Date(host.createdAt).toLocaleDateString()}
                            </span>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon-sm"
                                  aria-label={`Actions for ${host.name}`}
                                >
                                  <MoreHorizontal />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onSelect={() => void navigate(topologyPath)}
                                >
                                  Open topology
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onSelect={() => void navigate(settingsPath)}
                                >
                                  Host settings
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onSelect={() => setRekeyHost(host)}
                                >
                                  Change key
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  variant="destructive"
                                  onSelect={() => setDeleteHost(host)}
                                >
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
              </TableBody>
            </Table>
          </TooltipProvider>
        </div>
      ) : null}

      <AddHostDialog open={isAddOpen} onOpenChange={setIsAddOpen} />
      <SocketKeyHelpDialog
        open={isKeyHelpOpen}
        onOpenChange={setIsKeyHelpOpen}
      />
      <ChangeKeyDialog
        host={rekeyHost}
        onOpenChange={(open) => {
          if (!open) setRekeyHost(null)
        }}
      />
      <DeleteHostDialog
        host={deleteHost}
        onOpenChange={(open) => {
          if (!open) setDeleteHost(null)
        }}
      />
    </div>
  )
}
