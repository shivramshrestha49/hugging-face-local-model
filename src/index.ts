import { HfInference } from "@huggingface/inference";

const inference = new HfInference(
    process.env.HF_TOKEN
)

async function embed() {
    const output = await inference.featureExtraction({
        model: 'sentence-transformers/all-MiniLM-L6-v2',
        inputs: 'My Cool Embeddings'
    });

    console.log(output);
}

async function translate() {
    const result = await inference.translation({
        model: 't5-base',
        inputs: "How is the weather in chicago?"
    })
    console.log(result);
}

translate();
// embed();