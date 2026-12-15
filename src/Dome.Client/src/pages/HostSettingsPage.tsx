import { useState, type ReactNode } from "react";
import { ArrowUpCircle, CircleHelp } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";

import { useUpdateSocket } from "@/api/mutations";
import { useSocketStatuses, useSockets } from "@/api/queries";
import { SocketKeyHelpDialog } from "@/components/SocketKeyHelpDialog";
import { ChangeKeyDialog } from "@/components/hosts/ChangeKeyDialog";
import { DeleteHostDialog } from "@/components/hosts/DeleteHostDialog";
import {
  hostUpdateMessage,
  keyStateDetail,
  socketVersionLabel,
} from "@/components/hosts/hostStatusDetails";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { hostStatusView } from "@/lib/hostStatus";
import { socketAddressError } from "@/lib/socketAddress";
import { cn } from "@/lib/utils";
import type { SocketRecord } from "@/types/sockets";

type FieldErrors = { name?: string; address?: string };

function GeneralCard({ socket }: Readonly<{ socket: SocketRecord }>) {
  const navigate = useNavigate();
  const update = useUpdateSocket();
  const [name, setName] = useState(socket.name);
  const [address, setAddress] = useState(socket.address);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const trimmedName = name.trim();
  const trimmedAddress = address.trim();
  const unchanged =
    trimmedName === socket.name && trimmedAddress === socket.address;

  const submit = () => {
    const next: FieldErrors = {};
    if (!trimmedName) next.name = "Name is required.";
    const addressError = socketAddressError(trimmedAddress);
    if (addressError) next.address = addressError;
    setErrors(next);
    setFormError(null);
    if (Object.keys(next).length > 0) return;

    update.mutate(
      {
        id: socket.id,
        name: trimmedName,
        address: trimmedAddress,
        previousName: socket.name,
      },
      {
        onSuccess: () => {
          toast.success(`Saved ${trimmedName}.`);
          if (trimmedName !== socket.name) {
            navigate(`/hosts/${encodeURIComponent(trimmedName)}/settings`, {
              replace: true,
            });
          }
        },
        onError: (error) => setFormError(error.message),
      },
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>General</CardTitle>
        <CardDescription>
          Name is unique and used as the host label. Address must be an https
          URL, for example https://host:5110.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <div className="grid gap-2">
            <Label htmlFor="host-settings-name">Name</Label>
            <Input
              id="host-settings-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="off"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "host-settings-name-error" : undefined}
            />
            {errors.name ? (
              <p id="host-settings-name-error" role="alert" className="text-sm text-destructive">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="host-settings-address">Address</Label>
            <Input
              id="host-settings-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={!!errors.address}
              aria-describedby={errors.address ? "host-settings-address-error" : undefined}
            />
            {errors.address ? (
              <p id="host-settings-address-error" role="alert" className="text-sm text-destructive">
                {errors.address}
              </p>
            ) : null}
          </div>
          {formError ? (
            <p role="alert" className="text-sm text-destructive">
              {formError}
            </p>
          ) : null}
          <div>
            <Button type="submit" disabled={unchanged || update.isPending}>
              {update.isPending ? "Saving…" : "Save"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

type ConnectionStatusProps = {
  view: ReturnType<typeof hostStatusView> | null;
  isError: boolean;
};

function ConnectionStatus({ view, isError }: Readonly<ConnectionStatusProps>) {
  const Icon = view?.icon;
  if (view && Icon) {
    return (
      <span
        className={cn(
          "flex items-center gap-1 font-medium",
          view.className,
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
        {view.label}
      </span>
    );
  }
  if (isError) {
    return (
      <span className="flex items-center gap-1 font-medium text-muted-foreground">
        <CircleHelp className="size-4" aria-hidden="true" />
        Status unavailable
      </span>
    );
  }
  return <Skeleton className="h-4 w-20" />;
}

function ConnectionCard({ socket }: Readonly<{ socket: SocketRecord }>) {
  const statuses = useSocketStatuses();
  const status = statuses.data?.find((item) => item.id === socket.id);
  const view = status ? hostStatusView(status.state) : null;
  const detail = keyStateDetail(status);
  const [isKeyOpen, setIsKeyOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connection</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <ConnectionStatus view={view} isError={statuses.isError} />
            <span className="font-mono text-muted-foreground">
              {socketVersionLabel(status)}
            </span>
            {status?.needsUpdate ? (
              <Badge variant="update">
                <ArrowUpCircle aria-hidden="true" />
                Update available
              </Badge>
            ) : null}
          </div>
          {status?.needsUpdate ? (
            <p className="text-sm text-muted-foreground">{hostUpdateMessage}</p>
          ) : null}
          {detail ? (
            <p className="text-sm text-muted-foreground">{detail.tooltip}</p>
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" onClick={() => setIsKeyOpen(true)}>
              Change key
            </Button>
            <Button
              variant="link"
              size="xs"
              onClick={() => setIsHelpOpen(true)}
            >
              Where do I find the key?
            </Button>
          </div>
        </div>
      </CardContent>
      <ChangeKeyDialog
        host={isKeyOpen ? socket : null}
        onOpenChange={setIsKeyOpen}
      />
      <SocketKeyHelpDialog open={isHelpOpen} onOpenChange={setIsHelpOpen} />
    </Card>
  );
}

function DangerCard({ socket }: Readonly<{ socket: SocketRecord }>) {
  const navigate = useNavigate();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <Card variant="destructive">
      <CardHeader>
        <CardTitle>
          <span className="text-destructive">Danger zone</span>
        </CardTitle>
        <CardDescription>
          Removing {socket.name} stops DOME from managing it. Its containers
          keep running.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button variant="destructive" onClick={() => setIsDeleteOpen(true)}>
          Delete host
        </Button>
      </CardContent>
      <DeleteHostDialog
        host={isDeleteOpen ? socket : null}
        onOpenChange={setIsDeleteOpen}
        onDeleted={() => navigate("/hosts")}
      />
    </Card>
  );
}

export function HostSettingsPage() {
  const { host = "" } = useParams();
  const sockets = useSockets();
  const socket = sockets.data?.sockets?.find((item) => item.name === host);

  let content: ReactNode = (
    <>
      <Skeleton className="h-56 w-full" />
      <Skeleton className="h-40 w-full" />
    </>
  );
  if (socket) {
    content = (
      <>
        <GeneralCard
          key={`${socket.id}:${socket.name}:${socket.address}`}
          socket={socket}
        />
        <ConnectionCard socket={socket} />
        <DangerCard socket={socket} />
      </>
    );
  } else if (sockets.isError) {
    content = (
      <div className="flex flex-col items-start gap-3">
        <p role="alert" className="text-sm text-destructive">
          {sockets.error.message}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => sockets.refetch()}
        >
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-6">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        {content}
      </div>
    </div>
  );
}
