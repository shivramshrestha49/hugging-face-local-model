import { pipeline } from '@huggingface/transformers';

async function embedder() {
    const embedder = await pipeline(
        'feature-extraction',
        'onnx-community/all-MiniLM-L6-v2-ONNX'
    )
    const result = await embedder('First Local Embeddings', {
        pooling: 'mean',
        normalize: true
    })
    console.log(result);
}

async function generateText() {
    const generator = await pipeline('text2text-generation', 'Xenova/LaMini-Flan-T5-783M');
    const output = await generator('how can I become more healthy?', {
    max_new_tokens: 100,
    });
    console.log(output);
}
generateText();
// embedder();