
export interface Game {
  id: string;
  title: string;
  genre: string;
  image: string;
  description: string;
}

export interface Equipment {
  id: string;
  name: string;
  count: number;
  icon: string;
  details: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
