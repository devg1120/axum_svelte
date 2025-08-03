FROM rust:latest as build

WORKDIR /app
COPY . .
RUN cargo build --release

#FROM rust:latest as build
#WORKDIR /app
COPY --from=build /app/target/release/privnote_server .
COPY --from=build /app/.env .
#COPY .env .
EXPOSE 4000
CMD ["./privnote_server"]
