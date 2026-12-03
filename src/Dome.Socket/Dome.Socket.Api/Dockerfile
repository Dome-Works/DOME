# Build context: repository root
FROM --platform=$BUILDPLATFORM mcr.microsoft.com/dotnet/sdk:11.0@sha256:2794448a07118a6eaf00f29ab5d2bf44928517ce5ff86505a63a69230374f599 AS build
WORKDIR /build

COPY Directory.Build.props Directory.Packages.props global.json ./
COPY src/Dome.Socket/Dome.Socket.Contracts/Dome.Socket.Contracts.csproj src/Dome.Socket/Dome.Socket.Contracts/
COPY src/Dome.Socket/Dome.Socket.Api/Dome.Socket.Api.csproj src/Dome.Socket/Dome.Socket.Api/

RUN dotnet restore src/Dome.Socket/Dome.Socket.Api/Dome.Socket.Api.csproj

COPY src/Dome.Socket/Dome.Socket.Contracts/ src/Dome.Socket/Dome.Socket.Contracts/
COPY src/Dome.Socket/Dome.Socket.Api/ src/Dome.Socket/Dome.Socket.Api/

ARG VERSION
RUN if [ -n "$VERSION" ]; then \
      dotnet publish src/Dome.Socket/Dome.Socket.Api/Dome.Socket.Api.csproj \
        -c Release \
        -o /app/publish \
        --no-restore \
        /p:UseAppHost=false \
        /p:Version="$VERSION" \
        /p:InformationalVersion="$VERSION"; \
    else \
      dotnet publish src/Dome.Socket/Dome.Socket.Api/Dome.Socket.Api.csproj \
        -c Release \
        -o /app/publish \
        --no-restore \
        /p:UseAppHost=false; \
    fi

FROM mcr.microsoft.com/dotnet/aspnet:11.0@sha256:ca396ece3f2a2e62c7a03f1d7d710b8bc7e8c9dea5597d091178d9f5bfca13f0 AS final
COPY --from=docker:27-cli@sha256:851f91d241214e7c6db86513b270d58776379aacc5eb9c4a87e5b47115e3065c /usr/local/bin/docker /usr/local/bin/docker
COPY --from=docker:27-cli@sha256:851f91d241214e7c6db86513b270d58776379aacc5eb9c4a87e5b47115e3065c /usr/local/libexec/docker/cli-plugins/docker-compose /usr/local/libexec/docker/cli-plugins/docker-compose
WORKDIR /app

COPY --from=build /app/publish .

ENV ASPNETCORE_HTTP_PORTS=
EXPOSE 8080

ENTRYPOINT ["dotnet", "Dome.Socket.Api.dll"]
