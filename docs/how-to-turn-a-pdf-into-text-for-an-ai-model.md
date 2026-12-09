# How to turn a PDF into text for an AI model

Turn PDF files and images into plain text that an AI model can read. Pages with a text layer are read directly; scanned pages are read with OCR.

## When to use it

Use this guide with [Image to Text OCR](https://apify.com/redfoxscout/ocr-pdf-image-text) when you want to do this job on a schedule or in a script instead of by hand. The repository [README](../README.md) shows how to start the Actor from curl, Python and JavaScript.

## Input

The example input is in [`examples/input.json`](../examples/input.json). These are its fields:

- `urls`: Links to PDF or image files, one per line, e.g. https://www.irs.gov/pub/irs-pdf/fw9.pdf. Each link must open the file itself, not a web page. Or use "Websites from another Actor" below.

## Steps

1. Put the links to the PDF or image files in `urls`, one per line. Each link must open the file without a login.
2. Set `ocrLanguage` if scanned pages are not in English.
3. Keep `includePages` on to get the text of each page, which is useful for splitting a document into chunks for a model.
4. Set `maxPages` and `maxOcrPages` to limit how much of a long document is read and how much OCR costs.
5. Read the `text` field of each row, or the `pages` list when you need page by page text.

## Output

Each row has more fields than these columns; see `examples/output-sample.json` in the repository for a full row. Three rows from a real run:

| url | fileType | pageCount | method | ocrConfidence | words |
|---|---|---|---|---|---|
| https://upload.wikimedia.org/wikipedia/commons/f/fb/Lorem_I… | png | 1 | ocr | 95 | 131 |
| https://www.irs.gov/pub/irs-pdf/fw9.pdf | pdf | 6 | pdf-text-layer |  | 6281 |
| https://upload.wikimedia.org/wikipedia/commons/b/be/NDL1292… | pdf | 1 | ocr | 67 | 198 |

**Price: $5 per 1,000 documents.** The first 2 OCR pages of each document are included; every further OCR page costs $0.002. Pages that already have a text layer never cost extra. Downloads that fail and files with no text are free. Apify's free plan ($5 monthly credit) covers about 1,000 text PDFs or images a month, or about 240 scans of 10 pages.

Actor: [Image to Text OCR on the Apify Store](https://apify.com/redfoxscout/ocr-pdf-image-text). Back to the [repository README](../README.md).
