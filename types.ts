
export interface User {
  id: string;
  username: string;
  fullName: string;
  profilePic: string;
  bio: string;
  followers: string[];
  following: string[];
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userPic: string;
  caption: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  likes: string[];
  comments: Comment[];
  tags: string[];
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
