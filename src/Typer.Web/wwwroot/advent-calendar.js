window.adventGetToday = function () {
    const today = new Date();
    return {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
        hour: today.getHours()
    };
};

window.adventScheduleCalendarRefresh = function () {
    const now = new Date();
    const nextRefresh = new Date(now);
    nextRefresh.setHours(24, 0, 0, 50);

    if (now.getFullYear() === 2026 &&
        now.getMonth() === 11 &&
        now.getDate() === 14 &&
        now.getHours() < 19) {
        nextRefresh.setDate(14);
        nextRefresh.setHours(19, 0, 0, 50);
    }

    const delay = Math.min(nextRefresh.getTime() - now.getTime(), 2147483647);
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
