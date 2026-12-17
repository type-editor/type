
// This is very crude, but unfortunately old iOS WebKit _pretends_
// that it has a clipboard API—all the objects and methods are
// there, they just don't work, and they are hard to test.
import {browser} from '@type-editor/commons';

const IOS_CLIPBOARD_MIN_WEBKIT = 604;
export const brokenClipboardAPI = browser.ios && browser.webkit_version < IOS_CLIPBOARD_MIN_WEBKIT;
