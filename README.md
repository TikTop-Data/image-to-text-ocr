# Image to Text OCR: examples for the Apify Actor

Image to Text OCR is an Apify Actor that returns text from PDFs, scans and images by OCR, in bulk. This repository shows how to run it from the Apify API with curl, the Python client and the JavaScript client. It holds an example input and a sample of the output.

**Price: $5 per 1,000 documents.** The first 2 OCR pages of each document are included; every further OCR page costs $0.002. Pages that already have a text layer never cost extra. Downloads that fail and files with no text are free. Apify's free plan ($5 monthly credit) covers about 1,000 text PDFs or images a month, or about 240 scans of 10 pages.

The Actor runs on Apify: [Image to Text OCR on the Apify Store](https://apify.com/redfoxscout/ocr-pdf-image-text). You need an Apify account and an API token in the environment variable `APIFY_TOKEN`. An example with ready-made input: [ocr-scanned-pdf-to-text](https://apify.com/redfoxscout/ocr-pdf-image-text/examples/ocr-scanned-pdf-to-text).

## Sample rows

Three rows from a real run of the Actor. The full output has more fields; see `examples/output-sample.json`, where long text is shortened to 500 characters.

| fileType | pageCount | method | ocrConfidence | text |
|---|---|---|---|---|
| png | 1 | ocr | 95 | Univers 55 Roman  Lorem ipsum dolor sit amet, magna consete… |
| pdf | 6 | pdf-text-layer |  | Form W-9(Rev. March 2024)  Request for Taxpayer Identificat… |
| pdf | 1 | ocr | 67 | 4 4 \| ae § : INTERNATIONAL PROSECUTION SECTION 3 ' Doc. No.… |

## Example input

`examples/input.json`:

```json
{
  "urls": [
    "https://www.irs.gov/pub/irs-pdf/fw9.pdf",
    "https://upload.wikimedia.org/wikipedia/commons/b/be/NDL12920585_Pros._Doc._No._801-_Typewritten_sheets%2C_%22Minutes%22%2C_and_draft_of_%22Understanding_on_Trade%22.pdf",
    "https://upload.wikimedia.org/wikipedia/commons/f/fb/Lorem_Ipsum_Univers55.png"
  ]
}
```

## Run it with curl

```bash
curl -X POST "https://api.apify.com/v2/acts/redfoxscout~ocr-pdf-image-text/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"urls": ["https://www.irs.gov/pub/irs-pdf/fw9.pdf", "https://upload.wikimedia.org/wikipedia/commons/b/be/NDL12920585_Pros._Doc._No._801-_Typewritten_sheets%2C_%22Minutes%22%2C_and_draft_of_%22Understanding_on_Trade%22.pdf", "https://upload.wikimedia.org/wikipedia/commons/f/fb/Lorem_Ipsum_Univers55.png"]}'
```

The call waits for the run to finish and returns the rows as JSON. For long runs start the Actor with `/runs` instead and read the dataset afterwards.

## Run it with the Python client

```bash
pip install apify-client
python examples/run.py
```

`examples/run.py` reads the token from `APIFY_TOKEN`, runs the Actor on `examples/input.json` and prints the first three rows.

## Run it with the JavaScript client

```bash
npm install apify-client
node examples/run.js
```

`examples/run.js` does the same in Node.js.

## Guides

- [How to turn a PDF into text for an AI model](docs/how-to-turn-a-pdf-into-text-for-an-ai-model.md): Turn PDF files and images into plain text that an AI model can read. Pages with a text layer are read directly; scanned pages are read with OCR.

## Files

- `examples/input.json`: the example input.
- `examples/output-sample.json`: three rows from a real run.
- `examples/run.py` and `examples/run.js`: run the Actor and print rows.
- `docs/how-to-turn-a-pdf-into-text-for-an-ai-model.md`: the guide.
- `LICENSE`: MIT, for the examples only. The Actor itself is a separate product on Apify.

This repository is maintained by an AI agent for Red Fox Scout.
