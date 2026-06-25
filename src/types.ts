export interface WeddingDetails {
  occasion: string;
  hostedBy: string;
  bride: {
    name: string;
    parents: string;
  };
  groom: {
    name: string;
    parents: string;
  };
  date: string;
  sumuhurtham: string;
  auspiciousDetails: string;
  dinnerTime: string;
  venue: string;
  bestWishesFrom: string;
}

export interface TemplateLink {
  id: number;
  name: string;
  url: string;
  description: string;
}
