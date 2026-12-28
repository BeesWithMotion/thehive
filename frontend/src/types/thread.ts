import type {ImageResponse} from "./post.ts";

export type Thread = {
    threadId: number,
    boardAbbreviation: string,
    threadTitle: string,
    threadDescription: string,
    threadAuthor: string,
    threadDate: string,
    image: ImageResponse | null
};

export type CreateThreadRequest = {
    threadTitle: string,
    threadDescription: string,
    //threadAuthor: string
};