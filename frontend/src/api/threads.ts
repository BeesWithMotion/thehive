import {apiGet, apiPostFormData} from "./client";
import type { CreateThreadRequest, Thread } from "../types/thread";

export function createThread(
    boardAbbreviation: string,
    request: CreateThreadRequest,
    image?: File | null
) {
    const formData = new FormData();

    formData.append(
        "thread",
        new Blob([JSON.stringify(request)], {
            type: "application/json",
        })
    );

    if (image) {
        formData.append("image", image);
    }

    return apiPostFormData<Thread>(
        `/api/boards/${boardAbbreviation}/threads`,
        formData,
    );
}

export function getThread(boardAbbreviation: string, threadId: number) {
    return apiGet<Thread>(`/api/boards/${boardAbbreviation}/threads/${threadId}`);
}

export function getThreads(boardAbbreviation: string) {
    return apiGet<Thread[]>(`/api/boards/${boardAbbreviation}/threads`);
}