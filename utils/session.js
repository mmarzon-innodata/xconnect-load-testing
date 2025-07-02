// Session management utilities
export function getCookies(sessionId) {
    return {
        'PHPSESSID': sessionId,
        'g_state': encodeURIComponent(JSON.stringify({i_l:0})) // Properly encoded JSON to avoid invalid byte warnings
    };
}