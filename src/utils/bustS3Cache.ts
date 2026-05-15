


export const bustS3Cache = (url?: string | null) => {
    if (!url) return null;
    if (url.startsWith('blob:')) return url;
    const sep = url.includes('?') ? '&' : '?'
    return `${url}${sep}cb=${Date.now()}`
}