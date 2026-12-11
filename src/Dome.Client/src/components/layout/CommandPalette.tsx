import { useEffect, useMemo } from 'react'
import { matchPath, useLocation, useNavigate } from 'react-router'
import { useQueries } from '@tanstack/react-query'
import {
  Box,
  FileText,
  List,
  Network,
  Pencil,
  Play,
  Rocket,
  Square,
  Trash2,
  Zap,
  HardDrive,
  Layers,
  Server,
  type LucideIcon,
} from 'lucide-react'

import { useDevices } from '@/api/queries'
import { fetchDeviceDiagram } from '@/api/containers'
import { queryKeys } from '@/api/queryKeys'
import { stackCanvasId } from '@/types/diagram'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { useHostActions } from '@/hooks/useHostActions'
import { usePendingContainers } from '@/hooks/usePendingContainers'
import { useHostSelection } from '@/hooks/useHostSelection'
import {
  buildActionItems,
  buildCommandItems,
  commandGroups,
  type CommandGroup as Group,
} from '@/lib/commandItems'
import { containerStateView } from '@/lib/containerState'
import { cn } from '@/lib/utils'
import type { CommandItem as Item } from '@/lib/commandItems'

const groupIcons: Record<Group, LucideIcon> = {
  Actions: Zap,
  Pages: FileText,
  Hosts: Server,
  Stacks: Layers,
  Containers: Box,
  Volumes: HardDrive,
}

const actionIcons: Record<string, LucideIcon> = {
  'action:start': Play,
  'action:stop': Square,
  'action:deploy': Rocket,
  'action:compose': Pencil,
  'action:delete': Trash2,
  'action:topology': Network,
  'action:containers': List,
  'action:stacks': Layers,
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const navigate = useNavigate()
  const devices = useDevices().data?.devices
  const names = useMemo(() => devices?.map((d) => d.name) ?? [], [devices])

  const queries = useQueries({
    queries: names.map((name) => ({
      queryKey: queryKeys.diagram(name),
      queryFn: ({ signal }: { signal: AbortSignal }) =>
        fetchDeviceDiagram(name, signal),
      enabled: open,
    })),
  })
  const loading = open && queries.some((query) => query.isLoading)

  const diagrams = Object.fromEntries(names.map((name, i) => [name, queries[i]?.data]))
  const { pathname } = useLocation()
  const host = matchPath('/hosts/:host/*', pathname)?.params.host ?? null
  const { selectedContainerId, selectedStackId } = useHostSelection()
  const { isActionPending, runContainerAction, deployStack } = useHostActions(host)
  const pendingOf = usePendingContainers()
  const diagram = host ? diagrams[host] : undefined
  const items = [
    ...(host
      ? buildActionItems(
          pathname,
          host,
          { container: selectedContainerId, stack: selectedStackId },
          diagram,
          (target) => pendingOf(host, target),
        )
      : []),
    ...buildCommandItems(devices ?? [], diagrams),
  ]

  const run = (item: Item) => {
    onOpenChange(false)
    if (item.action === 'deploy') {
      const stack = diagram?.stacks.find((s) => s.id !== null && stackCanvasId(s) === selectedStackId)
      if (stack?.id) void deployStack(stack.id, stack.projectName)
    } else if (item.action) {
      const container = diagram?.containers.find((c) => c.id === selectedContainerId)
      if (container) void runContainerAction(item.action, container)
    } else {
      void navigate(item.to, { replace: item.replace })
    }
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.key?.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return
      if (!open && document.querySelector('[role="dialog"]')) return
      event.preventDefault()
      onOpenChange(!open)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search"
      description="Search pages, hosts, stacks, containers and volumes"
    >
      <CommandInput placeholder="Search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {commandGroups.map((group) => {
          const groupItems = items.filter((item) => item.group === group)
          if (groupItems.length === 0) return null
          const Icon = groupIcons[group]
          return (
            <CommandGroup key={group} heading={group}>
              {groupItems.map((item) => {
                const state = item.container
                  ? containerStateView(
                      item.container.container,
                      pendingOf(item.container.deviceName, item.container.container),
                    )
                  : null
                const ItemIcon = state?.icon ?? actionIcons[item.id] ?? Icon
                return (
                  <CommandItem
                    key={item.id}
                    value={`${item.id} ${item.label} ${item.detail} ${item.keywords.join(' ')}`}
                    disabled={item.action !== undefined && isActionPending}
                    onSelect={() => run(item)}
                  >
                    <ItemIcon
                      className={cn(
                        state?.className,
                        state?.iconClassName,
                        item.destructive && 'text-destructive',
                      )}
                    />
                    <span className="truncate">{item.label}</span>
                    {state && (
                      <span className="text-xs text-muted-foreground">
                        {state.label}
                      </span>
                    )}
                    {item.detail && (
                      <span className="ml-auto truncate text-xs text-muted-foreground">
                        {item.detail}
                      </span>
                    )}
                  </CommandItem>
                )
              })}
            </CommandGroup>
          )
        })}
        {loading && (
          <output className="block px-4 py-2 text-xs text-muted-foreground">
            Loading…
          </output>
        )}
      </CommandList>
    </CommandDialog>
  )
}
