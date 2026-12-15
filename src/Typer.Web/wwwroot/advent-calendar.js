window.adventGetToday = function () {
    const today = new Date();
    return {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
        hour: today.getHours(),
        minute: today.getMinutes(),
        second: today.getSeconds()
    };
};

window.adventScheduleCalendarRefresh = function () {
    const now = new Date();
    const nextRefresh = new Date(now);
    nextRefresh.setHours(22, 0, 5, 0);

    if (now >= nextRefresh) {
        nextRefresh.setDate(nextRefresh.getDate() + 1);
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
