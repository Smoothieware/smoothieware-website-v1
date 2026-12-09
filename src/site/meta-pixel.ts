/**
 * meta-pixel.ts — Meta (Facebook) Pixel behind the vanilla-cookieconsent banner.
 *
 * The pixel feeds the "all website visitors" audience in Meta Ads Manager and is
 * loaded only after the visitor accepts the "marketing" category. Any element
 * with data-cc="show-preferencesModal" reopens the choice (library feature).
 */

import * as CookieConsent from 'vanilla-cookieconsent';
import { may_track } from './lib/consent';

/** Dataset "Smoothieware" in Meta Events Manager. */
const PIXEL_ID = '1925306608453839';

type Fbq = {
    (...args: unknown[]): void;
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[][];
    loaded: boolean;
    version: string;
    push: Fbq;
};

declare global {
    interface Window { fbq?: Fbq; _fbq?: Fbq }
}

/** Meta's standard loader: calls are queued until fbevents.js arrives. */
function load_pixel(): void {
    if (window.fbq) {
        window.fbq('consent', 'grant');
        return;
    }
    const fbq = ((...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
    }) as Fbq;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);

    // Page views only: no automatic collection of button clicks or page metadata.
    fbq('set', 'autoConfig', false, PIXEL_ID);
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
}

function apply_choice(): void {
    if (CookieConsent.acceptedCategory('marketing') && may_track(location.hostname, opted_out)) load_pixel();
    else window.fbq?.('consent', 'revoke');
}

const opted_out = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

document.documentElement.classList.add('cc--darkmode');
// Local previews and browsers sending Global Privacy Control are never asked.
if (may_track(location.hostname, opted_out)) {
    void CookieConsent.run({
        guiOptions: { consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true } },
        categories: {
            necessary: { enabled: true, readOnly: true },
            marketing: { autoClear: { cookies: [{ name: '_fbp' }, { name: '_fbc' }] } },
        },
        onConsent: apply_choice,
        onChange: apply_choice,
        language: {
            default: 'en',
            translations: {
                en: {
                    consentModal: {
                        title: 'Advertising cookie',
                        description: 'May we use a Meta (Facebook) cookie to show Smoothieboard ads to people who visited this site? <a href="/privacy">Details</a>',
                        acceptAllBtn: 'Accept',
                        acceptNecessaryBtn: 'Decline',
                    },
                    preferencesModal: {
                        title: 'Cookie choices',
                        acceptAllBtn: 'Accept all',
                        acceptNecessaryBtn: 'Decline all',
                        savePreferencesBtn: 'Save choice',
                        closeIconLabel: 'Close',
                        sections: [
                            { title: 'Needed by the site', description: 'Remembers your choice here.', linkedCategory: 'necessary' },
                            { title: 'Advertising', description: 'The Meta Pixel tells Meta which pages of this site you visited.', linkedCategory: 'marketing' },
                        ],
                    },
                },
            },
        },
    });
}
