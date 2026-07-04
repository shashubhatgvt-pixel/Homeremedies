export interface Remedy {
  id: string;
  title: string;
  problemTreated: string;
  description: string;
  ingredients: string[];
  alternativeIngredients: string[];
  preparation: string[];
  benefits: string[];
  precautions: string[];
  relatedPlants: string[];
}

export interface Plant {
  id: string;
  scientificName: string;
  englishName: string;
  localName: string;
  imageUrl: string;
  medicinalUses: string[];
  partsUsed: string[];
  growingMethod: string;
  sustainabilityTips: string;
}

export interface Ingredient {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  storage: string;
  alternativeIngredients: string[];
  usedIn: string[];
}

export interface FirstAidTopic {
  id: string;
  topic: string;
  description: string;
  steps: string[];
  remedies: {
    title: string;
    description: string;
  }[];
  precautions: string[];
}

export interface SustainabilityInitiative {
  id: string;
  title: string;
  description: string;
  steps: string[];
  benefits: string[];
}

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
}
