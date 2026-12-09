/** Where the advertising banner and pixel may run at all (see ../meta-pixel.ts). */

const LIVE_HOSTS = ['smoothieware.org', 'www.smoothieware.org'];

export function may_track(host: string, opted_out_by_browser: boolean): boolean {
    return LIVE_HOSTS.includes(host) && !opted_out_by_browser;
}
