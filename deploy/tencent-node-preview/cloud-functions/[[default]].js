import {relayRequest as relay} from '../proxy.mjs';
export async function onRequest(context){return relay(context);}
