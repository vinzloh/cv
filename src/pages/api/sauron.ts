import type { APIRoute } from 'astro';

import * as $ from 'cheerio';
import { template } from 'es-toolkit/compat';

import { tryEval, tryParseJSON } from '@/helpers';
import { applyTransformSheet, type TrollSpec } from '@/lib/transforms';

export const POST: APIRoute = async (props) => {
  const requestJson = await props.request.json();
  const responseJson = await trolling(requestJson);
  return new Response(JSON.stringify(responseJson), {
    headers: { 'Content-Type': 'application/json' },
  });
};

const trolling = async (props: {
  url: string;
  transformSheet?: string;
  trolls: TrollSpec[];
}) => {
  try {
    const { url, trolls = [], transformSheet } = props;
    if (trolls.length === 0) {
      return {
        status: false,
        error: 'Missing trolls',
      };
    }

    const body = await (
      await fetch(url, {
        headers: {
          Accept: 'text/html,application/xhtml+xml',
          'User-Agent':
            'Mozilla/5.0 (compatible; cv-workers/1.0; +https://cv.vince-lohhh.workers.dev)',
        },
      })
    ).text();
    const page = $.load(body, { xmlMode: body.includes('<?xml') });

    const builtIn = applyTransformSheet(transformSheet, page, trolls);
    if (builtIn) return builtIn;

    return trolls
      .filter(({ prop }) => !prop.includes('!'))
      .map(({ prop, selector, transform }) => [
        prop,
        tryParseJSON(
          tryEval(() =>
            template(`<%= ${transform} %>`)({
              o: page(selector),
            })
          )
        ),
      ])
      .reduce<Record<string, unknown>>(
        (acc, [prop, value]) => ({ ...acc, [prop]: value }),
        {}
      );
  } catch (error) {
    return { status: false, error: (error as Error).toString() };
  }
};
