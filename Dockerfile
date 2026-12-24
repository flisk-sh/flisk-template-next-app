# A real create-next-app project (App Router, TypeScript, no Tailwind): the scaffolder runs at build time.
FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33
WORKDIR /work
RUN npx --ignore-scripts --yes create-next-app@16.4.6 app --ts --app --no-tailwind --eslint --no-src-dir --import-alias "@/*" \
    --use-npm --yes --disable-git </dev/null
WORKDIR /work/app
RUN chown -R node:node .
USER node
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 CMD node -e 'fetch("http://127.0.0.1:" + (process.env.PORT || 3000) + (process.env.FLISK_HEALTH_PATH || "/"), { redirect: "manual" }).then(r => process.exit(r.status < 400 ? 0 : 1), () => process.exit(1))'
# next dev must listen beyond loopback (-H) and on the port Flisk assigns.
CMD ["sh", "-c", "npx next dev -H 0.0.0.0 -p ${PORT:-3000}"]
