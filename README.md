# Hugging Face Practice

Small TypeScript experiments with Hugging Face, using two approaches:

- **Hosted inference** (`src/index.ts`) uses `@huggingface/inference` to call models on Hugging Face's servers.
- **Local inference** (`src/transformers.ts`) uses `@huggingface/transformers` to run models on your machine.

## Prerequisites

- Node.js 20 or later (the `start` script uses `--env-file`)
- A Hugging Face access token, needed for hosted inference only

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```
HF_TOKEN=your_huggingface_token
```

`.env` and `node_modules` are git-ignored.

## Usage

```bash
npm start
```

This runs `src/transformers.ts`. To run the hosted example instead, change the file path in the `start` script in `package.json` to `src/index.ts`.

## Examples

### `src/index.ts` (hosted)

| Function      | Model                                    | Task                      |
| ------------- | ---------------------------------------- | ------------------------- |
| `embed()`     | `sentence-transformers/all-MiniLM-L6-v2` | Feature extraction        |
| `translate()` | `t5-base`                                | Translation (English to German by default) |

### `src/transformers.ts` (local)

| Function         | Model                              | Task                    |
| ---------------- | ---------------------------------- | ----------------------- |
| `embedder()`     | `onnx-community/all-MiniLM-L6-v2-ONNX` | Feature extraction (mean pooling, normalized) |
| `generateText()` | `Xenova/LaMini-Flan-T5-783M`       | Text-to-text generation |

Each file calls one function at the bottom. Comment or uncomment the calls to switch between examples.

Local models are downloaded on first run and cached, so the first run is slower.

## Project structure

```
src/
  index.ts          # Hosted inference examples
  transformers.ts   # Local inference examples
package.json
tsconfig.json
```
