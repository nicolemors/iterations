import { getBlockChildren } from "./client";
import { mapRichText } from "./properties";
import type { NotionBlock, RawNotionBlock, RawRichText } from "./types";

interface RawTableRowBlock extends RawNotionBlock {
  type: "table_row";
  table_row: { cells: RawRichText[][] };
}

function cellText(cells: RawRichText[][], index: number): string {
  return (cells[index] ?? []).map((t) => t.plain_text).join("");
}

/**
 * Converts raw Notion blocks into the typed NotionBlock union. Unrecognized
 * block types (toggle, callout, divider, etc. — anything outside the kinds
 * actually observed in real Work/Writing content) are skipped rather
 * than thrown: this is a renderer input, and failing soft on an unfamiliar
 * block is correct where failing hard would take down the whole page.
 */
export async function mapBlocks(raw: RawNotionBlock[]): Promise<NotionBlock[]> {
  const mapped: NotionBlock[] = [];

  for (const block of raw) {
    switch (block.type) {
      case "heading_1":
      case "heading_2":
      case "heading_3":
      case "heading_4":
      case "paragraph":
      case "quote": {
        const content = block[block.type] as { rich_text: RawRichText[] } | undefined;
        if (!content) break;
        mapped.push({ type: block.type, id: block.id, text: mapRichText(content.rich_text) });
        break;
      }

      case "image": {
        const image = block.image as
          | { type: "file"; file: { url: string }; caption: RawRichText[] }
          | { type: "external"; external: { url: string }; caption: RawRichText[] }
          | undefined;
        if (!image) break;
        mapped.push({
          type: "image",
          id: block.id,
          source: image.type,
          url: image.type === "file" ? image.file.url : image.external.url,
          caption: mapRichText(image.caption ?? []),
        });
        break;
      }

      case "video": {
        const video = block.video as
          | { type: "file"; file: { url: string }; caption: RawRichText[] }
          | { type: "external"; external: { url: string }; caption: RawRichText[] }
          | undefined;
        if (!video) break;
        mapped.push({
          type: "video",
          id: block.id,
          source: video.type,
          url: video.type === "file" ? video.file.url : video.external.url,
          caption: mapRichText(video.caption ?? []),
        });
        break;
      }

      case "column_list": {
        // A column list's columns, and each column's blocks, are children
        // fetched separately (like a table's rows).
        const columnBlocks = await getBlockChildren<RawNotionBlock>(block.id);
        const columns = await Promise.all(
          columnBlocks
            .filter((c) => c.type === "column")
            .map(async (c) => ({
              ratio: (c.column as { width_ratio?: number } | undefined)?.width_ratio,
              blocks: await mapBlocks(await getBlockChildren<RawNotionBlock>(c.id)),
            })),
        );
        if (columns.length > 0) mapped.push({ type: "columns", id: block.id, columns });
        break;
      }

      case "table": {
        // Table rows aren't inline in the first fetch — a table block's
        // children must be fetched separately.
        const rows = await getBlockChildren<RawTableRowBlock>(block.id);
        const [numberRow, labelRow] = rows;
        if (!numberRow || !labelRow) break;
        const columnCount = Math.max(numberRow.table_row.cells.length, labelRow.table_row.cells.length);
        const numbers: string[] = [];
        const labels: string[] = [];
        for (let i = 0; i < columnCount; i++) {
          numbers.push(cellText(numberRow.table_row.cells, i));
          labels.push(cellText(labelRow.table_row.cells, i));
        }
        mapped.push({ type: "stat_row", id: block.id, numbers, labels });
        break;
      }

      default:
        break;
    }
  }

  return mapped;
}
