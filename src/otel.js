import dotenv from 'dotenv';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-grpc';
import resourcesPkg from '@opentelemetry/resources';
import semanticPkg from '@opentelemetry/semantic-conventions';

dotenv.config();

const otlpEndpoint = process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://172.15.3.56:4317';
const serviceName = process.env.OTEL_SERVICE_NAME || 'sample-nodejs-api';
const serviceVersion = process.env.OTEL_SERVICE_VERSION || process.env.npm_package_version || '1.0.0';

const { resourceFromAttributes } = resourcesPkg;
const { SemanticResourceAttributes } = semanticPkg;

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [SemanticResourceAttributes.SERVICE_NAME]: serviceName,
    [SemanticResourceAttributes.SERVICE_VERSION]: serviceVersion
  }),
  traceExporter: new OTLPTraceExporter({ url: otlpEndpoint }),
  instrumentations: [getNodeAutoInstrumentations()]
});

try {
  sdk.start();
} catch (err) {
  console.error('OpenTelemetry start error:', err);
}

const shutdown = async (signal) => {
  try {
    await sdk.shutdown();
  } catch (err) {
    console.error('OpenTelemetry shutdown error:', err);
  } finally {
    if (signal) process.kill(process.pid, signal);
  }
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
