# AI-Chabox-FE

## Development with Docker Compose

### 1. Start the development environment

Run the following command to build and start the container in detached mode:

```powershell
docker compose up -d
```

- The Next.js application will run on port 3000 (http://localhost:3000).
- Source code is synchronized between the host and the container via volume.

### 2. Watch and automatically sync/rebuild on source code changes

Use the following command to watch for file changes and perform actions (sync, rebuild) as configured in `docker-compose.yml`:

```powershell
docker compose watch --no-up
```

- When you change files in the project directory, Docker Compose will automatically sync or rebuild the container according to the `develop.watch` configuration.
- This command does not start the container, it only watches and performs actions when changes occur.

### 3. Stop the development environment

```powershell
docker compose down
```

## Notes

- Make sure Docker Desktop and Docker Compose version >= 2.20 to use the `develop.watch` feature.
- If you encounter permission or sync issues, check the volume configuration in `docker-compose.yml` and the project directory permissions.

---

**References:**

- [Docker Compose Develop](https://docs.docker.com/compose/compose-file/develop/)
- [Next.js Development with Docker](https://nextjs.org/docs/deployment#docker)
