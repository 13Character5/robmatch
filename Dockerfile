FROM chimeralinux/chimera:latest as build
WORKDIR /app
COPY . .
WORKDIR /app/pp
RUN apk add --no-cache gmake llvm23-clang-default
COPY pp /usr/local/bin
FROM chimeralinux/chimera:latest as run
COPY --from=build /app /app
COPY /app/pp/pp /usr/local/bin
WORKDIR /app
CMD ["./softshell","."]
