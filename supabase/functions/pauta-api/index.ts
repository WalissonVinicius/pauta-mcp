import { createApi } from './api.js';

const reviewUrl = Deno.env.get('PAUTA_REVIEW_URL') || 'https://pauta.walisson.dev/';
Deno.serve(createApi(reviewUrl));
