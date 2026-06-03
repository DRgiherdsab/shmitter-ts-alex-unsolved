export interface User {
    avatar: string;
    name: string;
}

export interface Stats {
    followers: number;
    following: number;
}

export interface ShmitterContextValue {
    user: User;
    stats: Stats;
    changeAvatar: (url: string | null) => void;
    changeName: (name: string | null) => void;
    changeFollowers: (delta: number) => void;
    changeFollowing: (delta: number) => void;
}