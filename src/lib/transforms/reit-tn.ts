import type { load } from 'cheerio';

export type CheerioPage = ReturnType<typeof load>;

export type TrollSpec = {
  prop: string;
  selector: string;
  transform: string;
};

const DIVIDEND_YEARS = [2030, 2029, 2028, 2027, 2026, 2025, 2024];
const PAYMENT_DATE_COL = 4;
const DIV_CENTS = 5;

/** Dividend row extractor for the `reitTn` transform sheet (no runtime eval). */
export function extractDividends(page: CheerioPage, selector: string) {
  const rows = page(selector).toArray();

  return rows
    .filter((tr) => {
      const tds = page(tr).children('td');
      const paymentDate = tds.eq(PAYMENT_DATE_COL).text();
      return DIVIDEND_YEARS.some((year) => paymentDate.includes(String(year)));
    })
    .filter((_, index) => index === 0)
    .map((tr, index) => {
      const tds = page(tr).children('td');
      const stockPage = page(tr).closest('#page');
      const dividend = tds.eq(DIV_CENTS).text();
      const ticker = stockPage.find('[data-code]').attr('data-code');

      return {
        ...(index === 0
          ? {
              symbolCode: stockPage.find('h2').text(),
              '<a>News': `https://www.klsescreener.com/v2/news/stock/${ticker}`,
            }
          : {}),
        dividend: `${tds.eq(PAYMENT_DATE_COL).text()} @ ${dividend}`,
      };
    });
}

export function applyReitTn(
  page: CheerioPage,
  trolls: TrollSpec[]
): Record<string, unknown> {
  return trolls
    .filter(({ prop }) => !prop.includes('!'))
    .reduce<Record<string, unknown>>((acc, { prop, selector }) => {
      if (prop === 'dividends' && selector === '#dividends tbody tr') {
        acc[prop] = extractDividends(page, selector);
      }
      return acc;
    }, {});
}
