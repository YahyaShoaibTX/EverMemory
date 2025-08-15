interface Participant {
  id: number;
  name: string;
  image: string;
  score: number;
}

export interface TournamentType {
  id: number;
  title: string;
  date: Date;
  image: string;
  location: string;
  participants: Participant[];
  status: string;
  format: string;
  level: string;
}
