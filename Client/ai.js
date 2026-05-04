import { HfInference } from '@huggingface/inference'

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

export async function getRecipeFromLlama(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    try {
        const response = await fetch("http://localhost:3001/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                prompt: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(data.error || "Something went wrong");
            return;
        }

        return(data.answer);
    } catch (error) {
        console.error("Could not connect to the server");
    }
}