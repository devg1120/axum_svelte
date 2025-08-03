import type { PageLoad } from "./$types";

export const load: PageLoad = async () => {
    //const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}`);
    const res = await fetch("http://0.0.0.0:3000/");

    if (!res.ok) {
        throw new Error("Failed to fetch todos");
    }

    return {
        todos: await res.json()
    };
};
