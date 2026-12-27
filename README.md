# Praveen Dhanaraj — Developer Portfolio

Java Spring Boot + Three.js portfolio, updated with CV-aligned content and project screenshot galleries.

## Run locally

Requires Java 17+ and Maven.

```bash
mvn spring-boot:run
```

Visit http://localhost:8080. Java profile content is at `src/main/java/com/praveen/portfolio/ProfileController.java`. Project content and links are in `src/main/resources/static/projects.json`. Screenshots are in `src/main/resources/static/assets/projects/`.

## Notes

- Only verified project links from the master CV were included. No APK or JAR downloads were provided, so no download buttons were fabricated.
- Academic assignment source code is not included.
- The solar-system background requires access to the Three.js CDN.
- Do not commit Firebase service-account secrets or private credentials.
