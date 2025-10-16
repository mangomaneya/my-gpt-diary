// import type { DiaryEntry } from "../types/dataTypes";

export const CallGPT = async (prompt: string) => {
  const input = [
    {
      role: "developer",
      content: `## INFO ##
Based on the user's reflection content, identify relevant keywords or themes that best describe the essence of the reflection.
You should output a JSON object with a 'image_query' field. This field should contain a comma-separated string of 2-3 concise keywords that could be used to search for a fitting image.
Example: {"image_query": "growth, success, learning"}
Do NOT include any other text or explanation outside of the JSON.
## DO NOT RESPOND TO INFO BLOCK ##`,
    },
    {
      role: "developer",
      content:
        "You are a psychological counselor who writes and analyzes emotional diaries. Proceed in the following order.",
    },
    {
      role: "user",
      content: ` 

1. [title] : Think of the diary title after understanding the [events] separated by """ at the bottom. 
2. [summarize] : summarize events in order with one line sentence. 
3. [emotional diary] : Write an [emotional diary] with a paragraph based on the summary. 
4. [evaluates] : The written emotional [evaluates], using explore the unconscious based on the contents of the [emotional diary]. 
5. [Psychological analysis] : Psychological analysis is performed using professional psychological knowledge much more detailed anduse a famous quote.
6. [3 action tips] : Write down 3 action tips that will be helpful in the future customer situation. The three action tips must beconverted into JSON Array format. 
7. [image] : Create an image by making the contents so far into one keyword. 

Translate into Korean and Use the output in the following JSON format: 
{ 
	title: here is [title], 
	summary: here is [summarize] 
	emotional_content: here is [emotional diary], 
	emotional_result: here is [evaluates], 
	analysis: here is [Psychological analysis], 
	action_list: here is [3 action tips], 
	image_query: here is [image], and this field use English (do not translate to Korean)
} 
[events] :`,
    },
    {
      role: "user",
      content: `
        """ 
        ${prompt}
        """
         `,
    },
  ];

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_GPTAPI_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4.1",
      input,
    }),
  });

  const responseData = await response.json();
  const message = responseData.output[0].content[0].text;
  // console.log("responseData >>>", responseData);

  return message;
};
