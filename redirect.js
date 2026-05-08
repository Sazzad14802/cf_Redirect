const match = window.location.pathname.match(
    /^\/problemset\/problem\/(\d+)\/([A-Za-z0-9_]+)$/
);

if (match) {
    const contestId = match[1];
    const problemId = match[2];

    window.location.replace(
        `https://codeforces.com/contest/${contestId}/problem/${problemId}`
    );
}