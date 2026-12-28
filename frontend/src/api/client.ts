import axios from "axios";

export const api = axios.create({
    baseURL: "/api",
});

function handleUnauthorized(status: number): void {
    if (status === 401 || status === 403) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("username");
        window.location.href = "/login";
    }
}

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        if(status) {
            handleUnauthorized(status);
        }

        return Promise.reject(error);
    }
)

function getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("authToken");

    if (!token) {
        return {};
    }

    return {
        Authorization: `Bearer ${token}`,
    };
}

export async function apiGet<T>(path: string): Promise<T> {
    const response = await fetch(path, {
        headers: {
            ...getAuthHeaders(),
        },
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json() as Promise<T>;
}

export async function apiPost<TResponse, TBody>(path: string, body: TBody): Promise<TResponse> {
    const response = await fetch(path, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...getAuthHeaders(),
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json() as Promise<TResponse>;
}

export async function apiPostFormData<TResponse>(
    path: string,
    formData: FormData
): Promise<TResponse> {
    const response = await fetch(path, {
        method: "POST",
        headers: {
            ...getAuthHeaders(),
        },
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json() as Promise<TResponse>;
}
