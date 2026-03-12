ARG FUNCTION_DIR="/var/task"

FROM oven/bun:1 AS build-image

ARG FUNCTION_DIR
WORKDIR ${FUNCTION_DIR}

# install dependencies
COPY dist/events/package.json dist/events/bun.lock ./
RUN bun install --frozen-lockfile --production

# Copy the function code
COPY dist/events/ .

FROM public.ecr.aws/docker/library/node:22-alpine AS release

# Add libc6-compat
RUN apk add --no-cache libc6-compat

ARG FUNCTION_DIR
WORKDIR ${FUNCTION_DIR}

COPY --from=build-image ${FUNCTION_DIR} ./

CMD ["node", "main.js"]
