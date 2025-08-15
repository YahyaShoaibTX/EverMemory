import {appImages} from './assets';

export const UPCOMING_TOURNAMINTS = [
  {
    id: 1,
    title: 'Lahore Smashers Open',
    date: new Date('2025-06-15'),
    image:
      'https://www.shutterstock.com/image-photo/football-world-championship-soccer-player-600nw-2253076431.jpg',
    location: 'Lahore, Racket Club',
    participants: [
      {
        id: 1,
        name: 'John Doe',
        image: 'https://randomuser.me/api/portraits/men/1.jpg',
        score: 2,
      },
      {
        id: 2,
        name: 'Jane Smith',
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
        score: 1,
      },
      {
        id: 3,
        name: 'Bob Johnson',
        image: 'https://randomuser.me/api/portraits/men/3.jpg',
        score: 0,
      },
      {
        id: 4,
        name: 'Bob Jackson',
        image: 'https://randomuser.me/api/portraits/men/4.jpg',
        score: 0,
      },
    ],
    status: 'ongoing',
    format: 'Doubles',
    level: 'advanced',
  },
  {
    id: 2,
    title: 'Karachi Grand Slam',
    date: new Date('2025-07-01'),
    image:
      'https://images.theconversation.com/files/438072/original/file-20211216-15-16l8s55.jpg?ixlib=rb-4.1.0&rect=13%2C6%2C4629%2C3083&q=20&auto=format&w=320&fit=clip&dpr=2&usm=12&cs=strip',
    location: 'Karachi Sports Arena',
    participants: [
      {
        id: 1,
        name: 'Alice Walker',
        image: 'https://randomuser.me/api/portraits/women/1.jpg',
        score: 3,
      },
      {
        id: 2,
        name: 'David Miller',
        image: 'https://randomuser.me/api/portraits/men/5.jpg',
        score: 2,
      },
      {
        id: 3,
        name: 'Chris Brown',
        image: 'https://randomuser.me/api/portraits/men/6.jpg',
        score: 1,
      },
      {
        id: 4,
        name: 'Chris Brown',
        image: 'https://randomuser.me/api/portraits/men/7.jpg',
        score: 1,
      },
    ],
    status: 'upcoming',
    format: 'Singles',
    level: 'intermediate',
  },
  {
    id: 3,
    title: 'Islamabad Invitational Cup',
    date: new Date('2025-07-20'),
    image:
      'https://thepfsa.co.uk/wp-content/uploads/2020/11/Football-Match-1024x682.jpg',
    location: 'Islamabad National Complex',
    participants: [
      {
        id: 1,
        name: 'Liam Gray',
        image: 'https://randomuser.me/api/portraits/men/7.jpg',
        score: 4,
      },
      {
        id: 2,
        name: 'Emma White',
        image: 'https://randomuser.me/api/portraits/women/2.jpg',
        score: 4,
      },
      {
        id: 3,
        name: 'Sophia Clark',
        image: 'https://randomuser.me/api/portraits/women/3.jpg',
        score: 2,
      },
      {
        id: 4,
        name: 'Sophia Clark',
        image: 'https://randomuser.me/api/portraits/women/34.jpg',
        score: 2,
      },
    ],
    status: 'upcoming',
    format: 'Mixed Doubles',
    level: 'beginner',
  },
  {
    id: 4,
    title: 'Multan Power Play Series',
    date: new Date('2025-08-05'),
    image:
      'https://st2.depositphotos.com/4318427/6334/i/450/depositphotos_63345113-stock-photo-football-match-for-children-training.jpg',
    location: 'Multan Tennis Club',
    participants: [
      {
        id: 1,
        name: 'Noah Wilson',
        image: 'https://randomuser.me/api/portraits/men/8.jpg',
        score: 5,
      },
      {
        id: 2,
        name: 'Olivia King',
        image: 'https://randomuser.me/api/portraits/women/4.jpg',
        score: 3,
      },
      {
        id: 3,
        name: 'Olivia King',
        image: 'https://randomuser.me/api/portraits/women/47.jpg',
        score: 3,
      },
      {
        id: 4,
        name: 'Olivia King',
        image: 'https://randomuser.me/api/portraits/women/41.jpg',
        score: 3,
      },
      {
        id: 5,
        name: 'Olivia King',
        image: 'https://randomuser.me/api/portraits/women/45.jpg',
        score: 3,
      },
      {
        id: 6,
        name: 'Olivia King',
        image: 'https://randomuser.me/api/portraits/women/48.jpg',
        score: 3,
      },
    ],
    status: 'completed',
    format: 'Singles',
    level: 'professional',
  },
];

export const LEAGUE_DATA = [
  {
    id: 1,
    title: 'Premier League',
    image: appImages.league1,
  },
  {
    id: 2,
    title: 'CBF League',
    image: appImages.league2,
  },
  {
    id: 3,
    title: 'LIGUE 1 League',
    image: appImages.league3,
  },
  {
    id: 4,
    title: 'Korean League',
    image: appImages.league4,
  },
];

export const PLAYERS_DATA = [
  {
    id: 1,
    name: 'John Doe',
    image: 'https://randomuser.me/api/portraits/men/1.jpg',
    score: 2,
  },
  {
    id: 2,
    name: 'Jane Smith',
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    score: 1,
  },
  {
    id: 3,
    name: 'Bob Johnson',
    image: 'https://randomuser.me/api/portraits/men/33.jpg',
    score: 0,
  },
  {
    id: 4,
    name: 'Bob Jackson',
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
    score: 0,
  },
  {
    id: 5,
    name: 'John Doe',
    image: 'https://randomuser.me/api/portraits/men/31.jpg',
    score: 2,
  },
  {
    id: 6,
    name: 'Jane Smith',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    score: 1,
  },
  {
    id: 7,
    name: 'Bob Johnson',
    image: 'https://randomuser.me/api/portraits/men/37.jpg',
    score: 0,
  },
  {
    id: 8,
    name: 'Bob Jackson',
    image: 'https://randomuser.me/api/portraits/men/63.jpg',
    score: 0,
  },
];
