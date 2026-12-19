
'use strict';

const SENSITIVE = /pass(word)?|token|secret|authori[sz]ation|cookie|e-?mail|phone|api[-_]?key|name$|message$/i;

function redact(value) {
    if (Array.isArray(value)) {
        return value.map(redact);
    }

    if (value && typeof value === 'object') {
        const result = {};

        for (const [key, item] of Object.entries(value)) {
            result[key] = SENSITIVE.test(key) ? '[redacted]' : redact(item);
        }

        return result;
    }

    return value;
}

function createLogger({ write = line => process.stdout.write(line + '\n'), level = 'info' } = {}) {
    const order = ['debug', 'info', 'warn', 'error'];

    function log(lvl, msg, fields = {}) {
        if (order.indexOf(lvl) < order.indexOf(level)) return;

        write(JSON.stringify({
            time: new Date().toISOString(),
            level: lvl,
            msg,
            ...redact(fields)
        }));
    }

    return {
        debug: (msg, fields) => log('debug', msg, fields),
        info: (msg, fields) => log('info', msg, fields),
        warn: (msg, fields) => log('warn', msg, fields),
        error: (msg, fields) => log('error', msg, fields)
    };
}

function requestLogger(logger) {
    return (req, res, next) => {
        const started = process.hrtime.bigint();

        res.on('finish', () => {
            const duration = Math.round(
                Number(process.hrtime.bigint() - started) / 1e5
            ) / 10;

            const fields = {
                method: req.method,
                path: req.path,
                status: res.statusCode,
                duration_ms: duration,
                request_id: req.id
            };

            if (res.statusCode >= 500) logger.error('request', fields);
            else if (res.statusCode >= 400) logger.warn('request', fields);
            else logger.info('request', fields);
        });

        next();
    };
}

module.exports = { redact, createLogger, requestLogger, SENSITIVE };
