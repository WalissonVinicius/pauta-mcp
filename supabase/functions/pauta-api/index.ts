import { createApi } from './api.js';

const reviewUrl = Deno.env.get('PAUTA_REVIEW_URL') || 'https://walissonvinicius.github.io/pauta-mcp/';
Deno.serve(createApi(reviewUrl));
