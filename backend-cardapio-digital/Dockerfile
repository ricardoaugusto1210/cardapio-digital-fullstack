# ESTÁGIO DE BUILD
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app

# Copia o pom.xml
COPY pom.xml .

# Baixa dependências
RUN mvn dependency:go-offline

# Copia o código fonte
COPY src ./src

# --- TRUQUE MESTRE ---
# Vamos apagar o properties atual e criar um novo via comando echo
# Isso remove qualquer caractere invisível ou erro de codificação do Windows
RUN rm -rf src/main/resources/application.properties && \
    echo "spring.application.name=cardapio" >> src/main/resources/application.properties && \
    echo "spring.datasource.url=\${SPRING_DATASOURCE_URL}" >> src/main/resources/application.properties && \
    echo "spring.datasource.username=\${SPRING_DATASOURCE_USERNAME}" >> src/main/resources/application.properties && \
    echo "spring.datasource.password=\${SPRING_DATASOURCE_PASSWORD}" >> src/main/resources/application.properties && \
    echo "spring.jpa.hibernate.ddl-auto=update" >> src/main/resources/application.properties && \
    echo "spring.jpa.show-sql=true" >> src/main/resources/application.properties

# Empacota (Agora sem erros de codificação!)
RUN mvn clean package -DskipTests

# ESTÁGIO DE EXECUÇÃO
FROM eclipse-temurin:21-jdk-jammy
WORKDIR /app
COPY --from=build /app/target/cardapio-0.0.1-SNAPSHOT.war app.war
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.war"]