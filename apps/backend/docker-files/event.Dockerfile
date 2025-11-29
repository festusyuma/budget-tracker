ARG FUNCTION_DIR="/var/task"

# Set up the base image
FROM public.ecr.aws/docker/library/node:22-bullseye AS build-image

# Include global arg in this stage of the build
ARG FUNCTION_DIR

WORKDIR ${FUNCTION_DIR}

# install dependencies
COPY dist/events/package.json ./
COPY dist/events/package-lock.json ./

RUN npm i --omit=dev --loglevel verbose --no-audit

# Copy the function code
COPY dist/events/ .

FROM public.ecr.aws/docker/library/node:22-alpine

# Add libc6-compat
RUN apk add --no-cache libc6-compat

# by default npm writes logs under /home/.npm and Lambda fs is read-only
ENV NPM_CONFIG_CACHE=/tmp/.npm

# Include global arg in this stage of the build
ARG FUNCTION_DIR

# Set working directory to function root directory
WORKDIR ${FUNCTION_DIR}

# Copy in the built dependencies
COPY --from=build-image ${FUNCTION_DIR} ./
RUN chmod +x ./generate-vouchers

# Pass the name of the function handler as an argument to the runtime
CMD ["node", "main.js"]
