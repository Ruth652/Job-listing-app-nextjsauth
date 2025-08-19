export function toggleBookmarkState(
    currentBookmarks:Record<string, boolean>, 
    jobId:string
):Record<string, boolean>{
    return {
        ...currentBookmarks,
        [jobId]:!currentBookmarks[jobId],
    }
}