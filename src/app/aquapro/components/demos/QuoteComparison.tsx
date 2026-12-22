import { focusRing } from "@/components/site/layout";
import { quotes } from "../../content";
import motion from "../aquapro.module.css";
import { demoCard, startAt } from "../styles";
import { DemoHeader } from "./DemoParts";

const usd = (value: number) => `USD ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

const total = {
  name: "Total",
  prices: quotes.vendors.map((_, vendor) => quotes.items.reduce((sum, item) => sum + item.prices[vendor], 0)),
};
const rows = [...quotes.items, total];

const cell = "whitespace-nowrap border-b border-[#D3E1E8] px-3 py-2.5 text-right";
const firstCell = "whitespace-nowrap border-b border-[#D3E1E8] px-3 py-2.5 text-left";

export default function QuoteComparison() {
  return (
    <>
      <DemoHeader title="Quote Comparison" status="Purchase order created" statusAt={3.4}>
        <strong className="font-semibold">RFQ:</strong> RFQ-26-0932, engine spares, 3 of 3 quotes received
      </DemoHeader>
      {/* On phones the table scrolls inside this box; it takes focus so the arrow keys can scroll it. */}
      <div role="region" aria-label="Quotations by vendor" tabIndex={0} className={`${demoCard} overflow-x-auto ${focusRing}`}>
        <table className="w-full border-collapse tabular-nums">
          <thead>
            <tr>
              <th scope="col" className={firstCell}>
                Item
              </th>
              {quotes.vendors.map((vendor) => (
                <th key={vendor} scope="col" className={cell}>
                  {vendor}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const lowest = Math.min(...row.prices);
              return (
                <tr key={row.name} className={row === total ? "font-bold" : undefined}>
                  <th scope="row" className={`${firstCell} ${row === total ? "" : "font-normal"}`}>
                    {row.name}
                  </th>
                  {row.prices.map((price, vendor) =>
                    price === lowest ? (
                      <td
                        key={quotes.vendors[vendor]}
                        style={startAt(0.4 + i * 0.5)}
                        className={`${cell} ${motion.lowest} bg-[#DFF4E6] font-bold text-[#0F6535]`}
                      >
                        {usd(price)}
                      </td>
                    ) : (
                      <td key={quotes.vendors[vendor]} className={cell}>
                        {usd(price)}
                      </td>
                    ),
                  )}
                </tr>
              );
            })}
            {quotes.terms.map((term) => (
              <tr key={term.name}>
                <th scope="row" className={`${firstCell} font-normal`}>
                  {term.name}
                </th>
                {term.values.map((value, vendor) => (
                  <td key={quotes.vendors[vendor]} className={cell}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
