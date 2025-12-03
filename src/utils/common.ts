export function formatDate(date: Date): string {
    const year: number = date.getFullYear();
    const month: string = String(date.getMonth() + 1).padStart(2, '0');
    const day: string = String(date.getDate()).padStart(2, '0');
    const hours: string = String(date.getHours()).padStart(2, '0');
    const minutes: string = String(date.getMinutes()).padStart(2, '0');
    const seconds: string = String(date.getSeconds()).padStart(2, '0');

    const formattedDate: string = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    return formattedDate;
}

export const getParams = (search: string): Record<string, string> => {
    const searchArr = search.slice(1).split('&').map(param => {
        const [key, value] = param.split('=');
        return [decodeURIComponent(key), decodeURIComponent(value)] as [string, string];
    });
    return Object.fromEntries(searchArr);
};