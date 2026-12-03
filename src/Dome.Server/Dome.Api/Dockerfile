# Build context: repository root
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0@sha256:2794448a07118a6eaf00f29ab5d2bf44928517ce5ff86505a63a69230374f599 AS build
WORKDIR /build

COPY Directory.Build.props Directory.Packages.props global.json ./

COPY src/Dome.Socket/Dome.Socket.Contracts/Dome.Socket.Contracts.csproj src/Dome.Socket/Dome.Socket.Contracts/
COPY src/Dome.Server/Dome.Shared/Dome.Shared.csproj src/Dome.Server/Dome.Shared/
COPY src/Dome.Server/Dome.Domain/Dome.Domain.csproj src/Dome.Server/Dome.Domain/
COPY src/Dome.Server/Dome.Business/Dome.Business.csproj src/Dome.Server/Dome.Business/
COPY src/Dome.Server/Dome.Api/Dome.Api.csproj src/Dome.Server/Dome.Api/

RUN dotnet restore src/Dome.Server/Dome.Api/Dome.Api.csproj

COPY src/Dome.Socket/Dome.Socket.Contracts/ src/Dome.Socket/Dome.Socket.Contracts/
COPY src/Dome.Server/Dome.Shared/ src/Dome.Server/Dome.Shared/
COPY src/Dome.Server/Dome.Domain/ src/Dome.Server/Dome.Domain/
COPY src/Dome.Server/Dome.Business/ src/Dome.Server/Dome.Business/
COPY src/Dome.Server/Dome.Api/ src/Dome.Server/Dome.Api/

ARG VERSION
# Telemetry environment label, baked into the assembly (not runtime configuration).
ARG DOME_ENVIRONMENT=Development
RUN if [ -n "$VERSION" ]; then \
      dotnet publish src/Dome.Server/Dome.Api/Dome.Api.csproj \
        -c Release \
        -o /app/publish \
        --no-restore \
        /p:UseAppHost=false \
        /p:Version="$VERSION" \
        /p:InformationalVersion="$VERSION" \
        /p:DomeEnvironment="$DOME_ENVIRONMENT"; \
    else \
      dotnet publish src/Dome.Server/Dome.Api/Dome.Api.csproj \
        -c Release \
        -o /app/publish \
        --no-restore \
        /p:UseAppHost=false \
        /p:DomeEnvironment="$DOME_ENVIRONMENT"; \
    fi

FROM mcr.microsoft.com/dotnet/aspnet:11.0@sha256:ca396ece3f2a2e62c7a03f1d7d710b8bc7e8c9dea5597d091178d9f5bfca13f0 AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "Dome.Api.dll"]
