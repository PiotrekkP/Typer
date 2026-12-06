window.adventGetToday = function () {
    const today = new Date();
    return {
        month: today.getMonth() + 1,
        day: today.getDate()
    };
};

window.adventScheduleMidnightReload = function () {
    const now = new Date();
    const nextMidnight = new Date(now);
    nextMidnight.setHours(24, 0, 0, 50);

    const delay = Math.min(nextMidnight.getTime() - now.getTime(), 2147483647);
    window.setTimeout(() => window.location.reload(), delay);
};

window.adventPlayMusic = async function () {
    const audio = document.getElementById('advent-music-player');
    if (!audio) return false;

    try {
        await audio.play();
        return true;
    } catch (error) {
        console.warn('Nie udało się uruchomić audio:', error);
        return false;
    }
};
