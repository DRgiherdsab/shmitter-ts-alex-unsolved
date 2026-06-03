import {createContext} from "react";
import type {ShmitterContextValue} from "./types";

export const ShmitterContext = createContext<ShmitterContextValue>({
    user: {
        name: 'User',
        avatar: 'url',
    },
    stats: {
        followers: 0,
        following: 0,
    },
    changeAvatar: (url: string | null) => console.log('Avatar changed', url),
    changeName: (name: string | null) => console.log('Name changed', name),
    changeFollowers: (delta: number) => {
        console.log('Followers changed', delta);
    },
    changeFollowing: (delta: number) => {
        console.log('Following changed', delta);
    },
});