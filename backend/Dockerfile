# Build Stage
FROM gradle:jdk21-jammy AS build
WORKDIR /app
COPY . .
RUN gradle build -x test --no-daemon

# Run Stage
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=build /app/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
