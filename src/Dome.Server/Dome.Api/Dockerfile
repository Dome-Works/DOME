# Build context: repository root
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0@sha256:df45bb838cf806ad4436aac1bf2246187824dd6b87c7c6d08b35238a33a57112 AS build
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

FROM mcr.microsoft.com/dotnet/aspnet:11.0@sha256:529e320c926237e4e65460db697c580d8f83c0c573bb340e6846a7e8d46cb8bf AS final
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080

ENTRYPOINT ["dotnet", "Dome.Api.dll"]
