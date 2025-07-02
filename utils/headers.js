// Common headers (same as JMeter Header Manager)
export const commonHeaders = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36 Edg/136.0.0.0',
    'Accept-Encoding': 'gzip, deflate, br, zstd',
    'Accept-Language': 'en-US,en;q=0.9'
};

// Form POST headers
export const formHeaders = Object.assign({}, commonHeaders, {
    'Content-Type': 'application/x-www-form-urlencoded'
});