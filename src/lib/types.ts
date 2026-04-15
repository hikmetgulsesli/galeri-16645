export interface Photo {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  filename: string;
  size: number;
  uploadedAt: Date;
  imageUrl?: string;
  location?: string;
}

export type Screen = "galeri" | "yukle" | "detay" | "silme" | "slayt";
