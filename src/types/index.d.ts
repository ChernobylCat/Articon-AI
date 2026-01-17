// User Related Types
declare type CreateUserParams = {
  clerkId: string | null;
  emailAddress: string | null;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  photoProfile: string | null;
};

declare type UpdateUserParams = {
  firstName: string;
  lastName: string;
  username: string;
  photoProfile: string;
};

declare type OpenAiImageGenerationProps = {
  clerkUserId: string;
  prompt: string;
  quality?: "standard" | "hd" | undefined;
  model: OpenAI.Images.ImageModel;
  n: string;
  resolution?:
    | "256x256"
    | "512x512"
    | "1024x1024"
    | "1792x1024"
    | "1024x1792"
    | undefined;
};

declare type OpenAIConfigParams = {
  prompt: string;
  quality: "standard" | "hd" | undefined;
  resolution:
    | "256x256"
    | "512x512"
    | "1024x1024"
    | "1792x1024"
    | "1024x1792"
    | null
    | undefined;
  model: OpenAI.Images.ImageModel;
  response_format: "url" | "b64_json" | null | undefined;
  n: number;
};

// Image Related Types
declare type CreateGeneratedImageParams = {
  path: string;
  prompt: string;
  quality: "standard" | "hd" | undefined;
  resolution:
    | "256x256"
    | "512x512"
    | "1024x1024"
    | "1792x1024"
    | "1024x1792"
    | null
    | undefined;
  generationModel: string;
  user: string;
};
