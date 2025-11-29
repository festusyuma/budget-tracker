ARG FUNCTION_DIR="/var/task"

FROM public.ecr.aws/awsguru/aws-lambda-adapter:0.8.4 AS aws-lambda-adapter

# Set up the base image
FROM public.ecr.aws/docker/library/node:22-bullseye AS build-image

# Include global arg in this stage of the build
ARG FUNCTION_DIR

WORKDIR ${FUNCTION_DIR}

# install dependencies
COPY dist/app/package.json ./
COPY dist/app/package-lock.json ./

RUN npm i --omit=dev --loglevel verbose --no-audit

# Copy the function code
COPY dist/app/ .

FROM public.ecr.aws/docker/library/node:22-alpine

# by default npm writes logs under /home/.npm and Lambda fs is read-only
ENV NPM_CONFIG_CACHE=/tmp/.npm

# Include global arg in this stage of the build
ARG FUNCTION_DIR

# Set working directory to function root directory
WORKDIR ${FUNCTION_DIR}

COPY --from=aws-lambda-adapter /lambda-adapter /opt/extensions/lambda-adapter

# Copy in the built dependencies
COPY --from=build-image ${FUNCTION_DIR} ${FUNCTION_DIR}

ENV PORT=8000
EXPOSE 8000

CMD ["node", "main.js"]
