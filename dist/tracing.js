"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.injectTraceContext = injectTraceContext;
const api_1 = require("@opentelemetry/api");
const instrumentation_http_1 = require("@opentelemetry/instrumentation-http");
const instrumentation_pino_1 = require("@opentelemetry/instrumentation-pino");
const sdk_node_1 = require("@opentelemetry/sdk-node");
const sdk_trace_1 = require("@opentelemetry/sdk-trace");
const version_1 = require("./version");
process.env.OTEL_SERVICE_NAME = process.env.OTEL_SERVICE_NAME || 'waha';
process.env.OTEL_METRICS_EXPORTER = process.env.OTEL_METRICS_EXPORTER || 'none';
process.env.OTEL_LOGS_EXPORTER = process.env.OTEL_LOGS_EXPORTER || 'none';
process.env.OTEL_TRACES_EXPORTER = process.env.OTEL_TRACES_EXPORTER || 'none';
process.env.OTEL_RESOURCE_ATTRIBUTES = getResourceAttributes();
function getResourceAttributes() {
    const attributes = [];
    if (process.env.OTEL_RESOURCE_ATTRIBUTES) {
        attributes.push(process.env.OTEL_RESOURCE_ATTRIBUTES);
    }
    attributes.push(`service.version=${version_1.VERSION.version}`);
    attributes.push(`service.engine=${version_1.VERSION.engine}`);
    attributes.push(`service.platform=${version_1.VERSION.platform}`);
    if (version_1.VERSION.browser) {
        attributes.push(`service.browser=${version_1.VERSION.browser}`);
    }
    if (version_1.VERSION.worker.id) {
        attributes.push(`worker.id=${version_1.VERSION.worker.id}`);
    }
    return attributes.join(',');
}
const OTelConfiguration = {
    instrumentations: [
        new instrumentation_http_1.HttpInstrumentation({
            ignoreOutgoingRequestHook: () => true,
        }),
        new instrumentation_pino_1.PinoInstrumentation({ disableLogSending: true }),
    ],
};
if (process.env.OTEL_TRACES_EXPORTER === 'none') {
    OTelConfiguration.spanProcessors = [new sdk_trace_1.NoopSpanProcessor()];
}
new sdk_node_1.NodeSDK(OTelConfiguration).start();
function injectTraceContext(req, res, next) {
    api_1.propagation.inject(api_1.context.active(), res, {
        set: function setHeader(response, key, value) {
            response.setHeader(key, value);
        },
    });
    next();
}
//# sourceMappingURL=tracing.js.map