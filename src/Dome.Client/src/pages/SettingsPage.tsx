import { Info, LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router";

import { useLogout } from "@/api/mutations";
import { useAuthStatus, useSettings } from "@/api/queries";
import { AboutCard } from "@/components/settings/AboutCard";
import { TelemetryToggle } from "@/components/settings/TelemetryToggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SettingsPage() {
  const navigate = useNavigate();
  const settings = useSettings();
  const auth = useAuthStatus();
  const logout = useLogout();

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => void navigate("/login", { replace: true }),
    });
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-6">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your account, privacy and onboarding.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>
              {auth.data?.username
                ? `Signed in as ${auth.data.username}.`
                : "Signed in."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-start gap-3">
              <Button
                variant="outline"
                onClick={handleLogout}
                disabled={logout.isPending}
              >
                {logout.isPending ? (
                  <LoaderCircle className="motion-safe:animate-spin" />
                ) : null}
                {logout.isPending ? "Logging out…" : "Log out"}
              </Button>
              {logout.isError ? (
                <p role="alert" className="text-sm text-destructive">
                  {logout.error.message || "Failed to log out"}
                </p>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {settings.data ? (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Telemetry</CardTitle>
                <CardDescription>
                  Control what DOME shares with its developers.
                </CardDescription>
                <div
                  role="note"
                  className="mt-2 flex items-start gap-2 rounded-md border border-status-update/30 bg-status-update/10 p-3 text-sm text-foreground"
                >
                  <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  <p>
                    We never collect data that could identify you or your
                    machine. Installations are recognised only by a random
                    identifier generated when DOME is first installed.
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <TelemetryToggle settings={settings.data} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Onboarding</CardTitle>
                <CardDescription>
                  Walk through the welcome steps shown on first launch again.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  onClick={() => navigate("/onboarding")}
                >
                  Revisit onboarding
                </Button>
              </CardContent>
            </Card>

            <AboutCard settings={settings.data} />
          </>
        ) : settings.isError ? (
          <div className="flex flex-col items-start gap-3">
            <p role="alert" className="text-sm text-destructive">
              {settings.error.message || "Failed to load settings"}
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={settings.isFetching}
              onClick={() => void settings.refetch()}
            >
              {settings.isFetching ? (
                <LoaderCircle className="motion-safe:animate-spin" />
              ) : null}
              Retry
            </Button>
          </div>
        ) : (
          <>
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-28 w-full" />
            <Skeleton className="h-40 w-full" />
          </>
        )}
      </div>
    </div>
  );
}
