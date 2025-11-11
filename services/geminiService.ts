
import { GoogleGenAI, Type, GenerateContentResponse, GroundingChunk } from "@google/genai";
import { type FormData, type OutreachResult, Field } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      companyName: {
        type: Type.STRING,
        description: 'The name of the company.',
      },
      linkedin: {
        type: Type.STRING,
        description: 'LinkedIn DM version, under 80 words, conversational.',
      },
      email: {
        type: Type.OBJECT,
        properties: {
          subject: { type: Type.STRING },
          body: { type: Type.STRING },
        },
        required: ['subject', 'body'],
        description: 'Cold email version, formal, includes subject line and body.',
      },
      socialMedia: {
        type: Type.STRING,
        description: 'Short Twitter/Instagram DM version, casual and engaging.',
      },
      source: {
        type: Type.OBJECT,
        description: 'The source article used for personalization.',
        properties: {
          title: { type: Type.STRING },
          uri: { type: Type.STRING },
        },
      },
    },
    required: ['companyName', 'linkedin', 'email', 'socialMedia'],
  },
};

const buildPrompt = (formData: FormData): string => {
  let fieldSpecificDetails = '';
  switch (formData.field) {
    case Field.WEB_DEVELOPMENT:
      if (formData.techStack) fieldSpecificDetails += `\n- Key Skills/Stack: ${formData.techStack}`;
      if (formData.projectLink) fieldSpecificDetails += `\n- Featured Project: ${formData.projectLink}`;
      break;
    case Field.AI_ML:
      if (formData.aiSkills) fieldSpecificDetails += `\n- Key AI/ML Skills: ${formData.aiSkills}`;
      if (formData.researchLink) fieldSpecificDetails += `\n- Relevant Research/Projects: ${formData.researchLink}`;
      break;
    case Field.UI_UX:
        if (formData.designTools) fieldSpecificDetails += `\n- Design Tools: ${formData.designTools}`;
        if (formData.designPortfolio) fieldSpecificDetails += `\n- Specialized Portfolio (e.g. Behance/Dribbble): ${formData.designPortfolio}`;
        break;
    case Field.DIGITAL_MARKETING:
        if (formData.marketingSpecialization) fieldSpecificDetails += `\n- Marketing Specializations: ${formData.marketingSpecialization}`;
        if (formData.campaignExample) fieldSpecificDetails += `\n- Campaign Example: ${formData.campaignExample}`;
        break;
    case Field.PRODUCT_MANAGEMENT:
        if (formData.pmSkills) fieldSpecificDetails += `\n- Key PM Skills: ${formData.pmSkills}`;
        if (formData.admiredProduct) fieldSpecificDetails += `\n- Product I Admire: ${formData.admiredProduct}`;
        break;
    default:
        break;
  }
  
  const userField = formData.field === Field.OTHER && formData.otherField ? formData.otherField : formData.field;
  
  const researchInstruction = formData.autoResearch
    ? `For each company, use your search tool to find a recent positive news item, blog post, product launch, or company achievement. This is crucial. Use this specific finding as a personalized "hook" or compliment in the first line of each message to make it timely and relevant. Also, include the source of your finding in the JSON output.`
    : `Personalize the message using general knowledge about the company.`;


  return `
    You are an expert career assistant specializing in crafting personalized and effective outreach messages for jobs and internships. Your goal is to write messages that feel natural, polite, and confident—not robotic.

    Based on the user's details and the company information provided below, generate three distinct outreach messages for each company listed.

    **User Details:**
    - Name: ${formData.name}
    - Field: ${userField}
    - Experience Summary: ${formData.experienceSummary}${fieldSpecificDetails}
    - Portfolio/Links: ${formData.links}
    - Desired Tone: ${formData.tone}

    **Company Details:**
    - Companies: ${formData.companyNames}
    - Recruiter/HR Name: ${formData.recruiterName || 'Not provided'}
    - Role Interested In: ${formData.role}

    **TASK:**
    ${researchInstruction}
    For each company listed in the 'Companies' field, create a JSON object with the following structure:
    1.  **companyName**: The name of the company.
    2.  **linkedin**: A LinkedIn DM version. It must be conversational and under 80 words.
    3.  **email**: A cold email version. It must be more formal and include a "subject" line and a "body".
    4.  **socialMedia**: A short Twitter/Instagram DM version. It must be casual and engaging.
    5.  **source**: If you used the search tool, include an object with the 'title' and 'uri' of the article you used for personalization.

    **Instructions for all messages:**
    - Start with an attention-grabbing first line based on your research.
    - Clearly highlight the user's value based on their "Experience Summary" and their field-specific details if provided.
    - End with a clear and polite call-to-action (e.g., asking for a chat, portfolio review, or an opportunity).
    - Strictly adhere to the specified tone: ${formData.tone}.
    - If a Recruiter/HR Name is provided, use it to address the message. If not, use a general but professional greeting (e.g., "Hi [Company Name] Team,").
    - Ensure your entire response is a valid JSON array matching the defined schema.
  `;
};

const getSourceFromGrounding = (response: GenerateContentResponse): { title: string; uri: string } | undefined => {
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks && groundingChunks.length > 0) {
        const firstWebChunk = groundingChunks.find(chunk => chunk.web) as GroundingChunk & { web: { title: string; uri: string }};
        if (firstWebChunk?.web) {
            return {
                title: firstWebChunk.web.title,
                uri: firstWebChunk.web.uri,
            };
        }
    }
    return undefined;
}


export const generateOutreachMessages = async (formData: FormData): Promise<OutreachResult[]> => {
  const prompt = buildPrompt(formData);
  
  const useGoogleSearch = formData.autoResearch;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        // FIX: Moved `tools` from a top-level property into the `config` object.
        tools: useGoogleSearch ? [{googleSearch: {}}] : undefined,
        // responseMimeType and responseSchema are not allowed when using googleSearch tool.
        ...( !useGoogleSearch && {
            responseMimeType: 'application/json',
            responseSchema: schema,
        })
      },
    });

    const jsonText = response.text.trim();
    let parsedJson = JSON.parse(jsonText);
    
    if (!Array.isArray(parsedJson)) {
        throw new Error("API did not return a valid array.");
    }
    
    // If google search was used, try to get the source from grounding metadata
    // and inject it into the results if the model didn't add it itself.
    if(useGoogleSearch) {
        const source = getSourceFromGrounding(response);
        if (source) {
            parsedJson = parsedJson.map(item => ({ ...item, source: item.source || source }));
        }
    }

    return parsedJson as OutreachResult[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate outreach messages from the API.");
  }
};

export const refineMessageText = async (originalText: string, instruction: string): Promise<string> => {
  const prompt = `
    You are an expert editor. Your task is to refine the following text based on the user's instruction.
    Only return the rewritten text, with no extra commentary or explanations. Preserve the original formatting (like "Subject: " line breaks) unless the instruction implies otherwise.

    Original Text:
    ---
    ${originalText}
    ---

    Instruction: ${instruction}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error calling Gemini API for refinement:", error);
    throw new Error("Failed to refine the message.");
  }
};
