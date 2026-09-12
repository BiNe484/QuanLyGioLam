const API_URL = import.meta.env.VITE_API_URL;


// Gọi API Google Apps Script
export async function api(action, data = {}) {

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            body: JSON.stringify({
                action,
                ...data
            })

        });


        if (!response.ok) {
            throw new Error("Không thể kết nối API");
        }


        const result = await response.json();

        return result;

    }
    catch (error) {

        console.error("API Error:", error);

        return {
            success: false,
            message: "Không thể kết nối đến máy chủ."
        };

    }

}